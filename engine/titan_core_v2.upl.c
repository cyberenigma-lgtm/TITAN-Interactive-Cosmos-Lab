/* Codigo generado formalmente por el compilador UPL+ (Dragon Book Standard) */
#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#ifdef _WIN32
#  include <conio.h>
#  include <windows.h>
static inline int upl_kbhit(void) { return _kbhit(); }
static inline int upl_getch(void) { return _getch(); }
static inline void upl_sleep_ms(int ms) { Sleep(ms); }
static inline void upl_clear_screen(void) {
    HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
    COORD coord = {0, 0};
    SetConsoleCursorPosition(hOut, coord);
}
static inline void upl_setup_console_fullscreen(void) {
    HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
    CONSOLE_CURSOR_INFO cursorInfo;
    GetConsoleCursorInfo(hOut, &cursorInfo);
    cursorInfo.bVisible = FALSE;
    SetConsoleCursorInfo(hOut, &cursorInfo);
    HWND hwnd = GetConsoleWindow();
    if (hwnd) ShowWindow(hwnd, SW_MAXIMIZE);
    system("cls");
}
#else
#  include <unistd.h>
#  include <termios.h>
static inline int upl_kbhit(void) { return 0; }
static inline int upl_getch(void) { return getchar(); }
static inline void upl_sleep_ms(int ms) { usleep(ms * 1000); }
static inline void upl_clear_screen(void) { printf("\033[H"); fflush(stdout); }
static inline void upl_setup_console_fullscreen(void) { printf("\033[?25l\033[2J\033[H"); fflush(stdout); }
#endif

static inline void checkpoint_guardar(const char* nombre) { (void)nombre; }
#define salto_logico_guardar checkpoint_guardar

#include "upl_comp3.h"

#ifndef UPL_EXPORT
#  if defined(_WIN32) || defined(__CYGWIN__)
#    define UPL_EXPORT __declspec(dllexport)
#  else
#    define UPL_EXPORT __attribute__((visibility("default")))
#  endif
#endif

#line 12 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_core_v2.upl"
/* [UPL_EMBED_START] */

#include <math.h>
#include <stdio.h>
#include <stdint.h>

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#define TITAN_API EMSCRIPTEN_KEEPALIVE
#else
#define TITAN_API
#endif

#define TITAN_MAX_BODIES 16

typedef struct {
    double x, y, z;
    double vx, vy, vz;
    double ax, ay, az;
    double mass;
} TitanBody;

static TitanBody g_bodies[TITAN_MAX_BODIES];
static int g_body_count = 0;

/* Newton-Raphson Kepler solver: solves M = E - e * sin(E) */
TITAN_API double titan_kepler_solve(double M, double e) {
    double E = M;
    for (int i = 0; i < 6; i++) {
        double f = E - e * sin(E) - M;
        double fp = 1.0 - e * cos(E);
        if (fabs(fp) < 1e-12) break;
        E -= f / fp;
    }
    return E;
}

/* Orbital elements -> Cartesian J2000 (writes into out[0..2]) */
TITAN_API void titan_orbit_pos(double a, double e, double inc, double lan, double M, double *out) {
    double E = titan_kepler_solve(M, e);
    double ox = a * (cos(E) - e);
    double oz = a * sqrt(1.0 - e * e) * sin(E);
    double yi = -oz * sin(inc);
    double zi = oz * cos(inc);
    double c = cos(lan), s = sin(lan);
    out[0] = ox * c - zi * s;
    out[1] = yi;
    out[2] = ox * s + zi * c;
}

/* Real equatorial J2000 RA/Dec (deg) -> Cartesian 3D */
TITAN_API void titan_radec_to_xyz(double ra_deg, double dec_deg, double dist, double *out) {
    double ra = ra_deg * (M_PI / 180.0);
    double dec = dec_deg * (M_PI / 180.0);
    out[0] = dist * cos(dec) * cos(ra);
    out[1] = dist * sin(dec);
    out[2] = -dist * cos(dec) * sin(ra);
}

/* Kinetic energy in megatons of TNT (rho = 2600 kg/m^3) */
TITAN_API double titan_energy_mt(double d_meters, double vel_kms) {
    double r = d_meters * 0.5;
    double mass = (4.0 / 3.0) * M_PI * r * r * r * 2600.0;
    double v = vel_kms * 1000.0;
    return (0.5 * mass * v * v) / 4.184e15;
}

/* Transient crater diameter in km (Melosh-Collins scaling, 45 deg impact) */
TITAN_API double titan_crater_km(double d_meters, double vel_kms) {
    double v = vel_kms * 1000.0;
    double dt = 1.161 * pow(2600.0 / 2500.0, 1.0 / 3.0)
              * pow(d_meters, 0.78) * pow(v, 0.44)
              * pow(9.81, -0.22) * pow(sin(M_PI / 4.0), 1.0 / 3.0);
    return dt / 1000.0;
}

/* DART kinetic deflection displacement in km over `days` */
TITAN_API double titan_dart_disp_km(double dv_mms, double days) {
    return (dv_mms / 1000.0) * (days * 86400.0) / 1000.0;
}

/* Velocity Verlet N-body integrator (G = 4*pi^2 AU^3 / (Msun * yr^2)) */
TITAN_API void titan_nbody_reset(void) { g_body_count = 0; }

TITAN_API int titan_nbody_add(double x, double y, double z, double vx, double vy, double vz, double mass) {
    if (g_body_count >= TITAN_MAX_BODIES) return -1;
    TitanBody *b = &g_bodies[g_body_count++];
    b->x = x; b->y = y; b->z = z;
    b->vx = vx; b->vy = vy; b->vz = vz;
    b->ax = 0.0; b->ay = 0.0; b->az = 0.0;
    b->mass = mass;
    return g_body_count - 1;
}

static void titan_compute_accel(void) {
    const double G = 4.0 * M_PI * M_PI;
    const double eps2 = 1e-6;
    for (int i = 0; i < g_body_count; i++) {
        g_bodies[i].ax = g_bodies[i].ay = g_bodies[i].az = 0.0;
    }
    for (int i = 0; i < g_body_count; i++) {
        for (int j = i + 1; j < g_body_count; j++) {
            double dx = g_bodies[j].x - g_bodies[i].x;
            double dy = g_bodies[j].y - g_bodies[i].y;
            double dz = g_bodies[j].z - g_bodies[i].z;
            double r2 = dx * dx + dy * dy + dz * dz + eps2;
            double inv_r3 = 1.0 / (r2 * sqrt(r2));
            double f = G * inv_r3;
            g_bodies[i].ax += f * g_bodies[j].mass * dx;
            g_bodies[i].ay += f * g_bodies[j].mass * dy;
            g_bodies[i].az += f * g_bodies[j].mass * dz;
            g_bodies[j].ax -= f * g_bodies[i].mass * dx;
            g_bodies[j].ay -= f * g_bodies[i].mass * dy;
            g_bodies[j].az -= f * g_bodies[i].mass * dz;
        }
    }
}

TITAN_API void titan_nbody_step(double dt_yr) {
    double dt2 = 0.5 * dt_yr * dt_yr;
    for (int i = 0; i < g_body_count; i++) {
        TitanBody *b = &g_bodies[i];
        b->x += b->vx * dt_yr + b->ax * dt2;
        b->y += b->vy * dt_yr + b->ay * dt2;
        b->z += b->vz * dt_yr + b->az * dt2;
        b->vx += 0.5 * b->ax * dt_yr;
        b->vy += 0.5 * b->ay * dt_yr;
        b->vz += 0.5 * b->az * dt_yr;
    }
    titan_compute_accel();
    for (int i = 0; i < g_body_count; i++) {
        TitanBody *b = &g_bodies[i];
        b->vx += 0.5 * b->ax * dt_yr;
        b->vy += 0.5 * b->ay * dt_yr;
        b->vz += 0.5 * b->az * dt_yr;
    }
}

TITAN_API double titan_nbody_x(int i) { return (i >= 0 && i < g_body_count) ? g_bodies[i].x : 0.0; }
TITAN_API double titan_nbody_y(int i) { return (i >= 0 && i < g_body_count) ? g_bodies[i].y : 0.0; }
TITAN_API double titan_nbody_z(int i) { return (i >= 0 && i < g_body_count) ? g_bodies[i].z : 0.0; }

/* [UPL_EMBED_END] */



#ifdef _WIN32
#if !defined(_WINDOWS_) && !defined(_WINCON_)
__declspec(dllimport) unsigned long __stdcall GetConsoleProcessList(unsigned long*, unsigned long);
#endif
static void __attribute__((destructor)) __upl_hold_console(void) {
    unsigned long __upl_pids[2];
    if (GetConsoleProcessList(__upl_pids, 2) == 1) {
        printf("\n[UPL+ Ejecucion finalizada] Presiona ENTER para cerrar la ventana...");
        fflush(stdout);
        getchar();
    }
}
#endif
#line 158 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_core_v2.upl"
int main(int argc, char **argv) {
#line 159 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_core_v2.upl"
    /* [UPL_EMBED_START] */

        titan_nbody_reset();
        /* Sun + Earth (1.0 AU, v = 2*pi AU/yr) */
        titan_nbody_add(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0);
        titan_nbody_add(1.0, 0.0, 0.0, 0.0, 2.0 * M_PI, 0.0, 3.003e-6);
        titan_compute_accel();
        for (int s = 0; s < 365; s++) titan_nbody_step(1.0 / 365.0);
        double ex = titan_nbody_x(1), ez = titan_nbody_z(1);
        double r_err = fabs(sqrt(ex * ex + ez * ez) - 1.0);
        double pos[3];
        titan_radec_to_xyz(266.4168, -29.0078, 26670.0, pos);
        printf("[TITAN Core v2 UPL+] 1 yr Verlet Earth r_err = %.3e AU\n", r_err);
        printf("[Sgr A* J2000]       (%.1f, %.1f, %.1f) ly\n", pos[0], pos[1], pos[2]);
        printf("[DEFENSA 140m 18.5]  %.2f MT TNT | crater %.2f km | DART 10mm/s 30d = +%.1f km\n",
               titan_energy_mt(140.0, 18.5), titan_crater_km(140.0, 18.5), titan_dart_disp_km(10.0, 30.0));
    
    /* [UPL_EMBED_END] */
#line 175 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_core_v2.upl"
    return 0LL;
}

