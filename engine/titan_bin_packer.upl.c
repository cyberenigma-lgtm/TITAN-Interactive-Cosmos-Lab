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

#line 9 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_bin_packer.upl"
/* [UPL_EMBED_START] */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <string.h>
#include <time.h>

typedef struct {
    float x, y, z;
    uint8_t r, g, b, kind;
} TitanPoint16;

static void spectral_rgb(char sp, uint8_t *r, uint8_t *g, uint8_t *b) {
    switch (sp) {
        case 'O': *r = 155; *g = 176; *b = 255; break;
        case 'B': *r = 170; *g = 191; *b = 255; break;
        case 'A': *r = 202; *g = 215; *b = 255; break;
        case 'F': *r = 248; *g = 247; *b = 255; break;
        case 'G': *r = 255; *g = 244; *b = 234; break;
        case 'K': *r = 255; *g = 210; *b = 161; break;
        case 'M': *r = 255; *g = 204; *b = 111; break;
        default:  *r = 225; *g = 235; *b = 255; break;
    }
}

static int pack_hyg_csv(const char *csv_path, const char *bin_path) {
    clock_t t0 = clock();
    FILE *in = fopen(csv_path, "rb");
    if (!in) { fprintf(stderr, "[ERROR] No se pudo abrir %s\n", csv_path); return 1; }
    FILE *out = fopen(bin_path, "wb");
    if (!out) { fclose(in); fprintf(stderr, "[ERROR] No se pudo crear %s\n", bin_path); return 1; }

    fseek(in, 0, SEEK_END);
    long csv_bytes = ftell(in);
    fseek(in, 0, SEEK_SET);

    static TitanPoint16 batch[4096];
    size_t bpos = 0, count = 0;
    char line[1024];
    int first = 1;
    while (fgets(line, sizeof line, in)) {
        if (first) { first = 0; continue; }
        /* Split CSV fields (empty fields preserved) */
        const char *fields[24] = {0};
        int fidx = 0;
        char *p = line;
        fields[fidx++] = p;
        while (*p && fidx < 24) {
            if (*p == ',') { *p = 0; fields[fidx++] = p + 1; }
            p++;
        }
        if (fidx < 20) continue;
        double x = atof(fields[17]);
        double y = atof(fields[18]);
        double z = atof(fields[19]);
        if (x == 0.0 && y == 0.0 && z == 0.0) continue;
        char sp = (fields[15] && fields[15][0]) ? fields[15][0] : 'G';
        TitanPoint16 pt;
        pt.x = (float)x;
        pt.y = (float)y;
        pt.z = (float)z;
        spectral_rgb(sp, &pt.r, &pt.g, &pt.b);
        pt.kind = 0;
        batch[bpos++] = pt;
        if (bpos == 4096) { fwrite(batch, sizeof(TitanPoint16), bpos, out); bpos = 0; }
        count++;
    }
    if (bpos > 0) fwrite(batch, sizeof(TitanPoint16), bpos, out);
    fclose(in);
    fclose(out);
    double ms = 1000.0 * (double)(clock() - t0) / (double)CLOCKS_PER_SEC;
    long bin_bytes = (long)(count * sizeof(TitanPoint16));
    double ratio = (bin_bytes > 0) ? ((double)csv_bytes / (double)bin_bytes) : 0.0;
    printf("[TITAN PACKER UPL+] %zu estrellas reales -> %s\n", count, bin_path);
    printf("  CSV: %ld B (%.2f MB) | BIN: %ld B (%.2f MB, 16 B/obj)\n",
           csv_bytes, csv_bytes / 1048576.0, bin_bytes, bin_bytes / 1048576.0);
    printf("  Compresion: %.2fx | Tiempo total: %.2f ms\n", ratio, ms);
    return count > 0 ? 0 : 2;
}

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
#line 91 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_bin_packer.upl"
int main(int argc, char **argv) {
#line 92 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_bin_packer.upl"
    /* [UPL_EMBED_START] */

        const char *csv = "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\hygdata_v3.csv";
        const char *bin = "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\hyg_real.bin";
        return pack_hyg_csv(csv, bin);
    
    /* [UPL_EMBED_END] */
#line 97 "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\engine\\titan_bin_packer.upl"
    return 0LL;
}

