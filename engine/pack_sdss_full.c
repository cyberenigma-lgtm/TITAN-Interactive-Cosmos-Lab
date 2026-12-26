#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <time.h>

#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif

typedef struct { float x, y, z; uint8_t r, g, b, kind; } TitanPoint16;

static int pack_galaxies(const char *src, const char *dst) {
    clock_t t0 = clock();
    FILE *in = fopen(src, "rb");
    FILE *out = fopen(dst, "wb");
    if (!in || !out) { printf("[ERR] open failed for %s\n", src); return 1; }
    char line[256]; size_t n = 0;
    while (fgets(line, sizeof line, in)) {
        if (line[0] < '0' || line[0] > '9') continue;
        double ra = 0, dec = 0, z = 0;
        if (sscanf(line, "%lf,%lf,%lf", &ra, &dec, &z) < 3 || z <= 0) continue;
        double rr = ra * M_PI / 180.0, dr = dec * M_PI / 180.0;
        double rad = 3800.0 + (z / 0.8) * 22200.0;
        double zn = z / 0.8; if (zn > 1.0) zn = 1.0;
        uint8_t cr = (uint8_t)(110 + 145 * zn);
        uint8_t cg = (uint8_t)(210 - 115 * zn);
        uint8_t cb = (uint8_t)(255 - 165 * zn);
        TitanPoint16 p = { (float)(rad*cos(dr)*cos(rr)), (float)(rad*sin(dr)), (float)(-rad*cos(dr)*sin(rr)), cr, cg, cb, 2 };
        fwrite(&p, sizeof p, 1, out); n++;
    }
    fclose(in); fclose(out);
    printf("[TITAN SDSS GALAXIES] %zu galaxias -> %s (%zu B, %.2f ms)\n",
           n, dst, n * sizeof(TitanPoint16), 1000.0 * (clock() - t0) / CLOCKS_PER_SEC);
    return 0;
}

static int pack_stars(const char *src, const char *dst) {
    clock_t t0 = clock();
    FILE *in = fopen(src, "rb");
    FILE *out = fopen(dst, "wb");
    if (!in || !out) { printf("[ERR] open failed for %s\n", src); return 1; }
    char line[256]; size_t n = 0;
    while (fgets(line, sizeof line, in)) {
        if (line[0] < '0' || line[0] > '9') continue;
        double ra = 0, dec = 0, u = 0, g = 0, r = 0, ii = 0, z = 0;
        if (sscanf(line, "%lf,%lf,%lf,%lf,%lf,%lf,%lf", &ra, &dec, &u, &g, &r, &ii, &z) < 5) continue;
        double rr = ra * M_PI / 180.0, dr = dec * M_PI / 180.0;
        /* Color index (g - r): blue-white O/B/A/F -> warm yellow G/K -> orange-red M */
        double gr = g - r;
        double t = (gr + 0.3) / 1.8;
        if (t < 0.0) t = 0.0; if (t > 1.0) t = 1.0;
        uint8_t cr = (uint8_t)(165 + 90 * t);
        uint8_t cg = (uint8_t)(210 - 65 * t);
        uint8_t cb = (uint8_t)(255 - 155 * t);
        /* Place stars across outer Galactic halo shell (1,600 .. 3,400 u) scaled by apparent mag g */
        double mn = (g - 14.0) / 4.0;
        if (mn < 0.0) mn = 0.0; if (mn > 1.0) mn = 1.0;
        double rad = 1600.0 + mn * 1800.0;
        TitanPoint16 p = { (float)(rad*cos(dr)*cos(rr)), (float)(rad*sin(dr)), (float)(-rad*cos(dr)*sin(rr)), cr, cg, cb, 0 };
        fwrite(&p, sizeof p, 1, out); n++;
    }
    fclose(in); fclose(out);
    printf("[TITAN SDSS STARS]    %zu estrellas -> %s (%zu B, %.2f ms)\n",
           n, dst, n * sizeof(TitanPoint16), 1000.0 * (clock() - t0) / CLOCKS_PER_SEC);
    return 0;
}

int main(void) {
    int rc = 0;
    rc |= pack_galaxies("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\data_raw\\sdss_galaxies_200k.csv",
                        "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\sdss_200k.bin");
    rc |= pack_stars("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\data_raw\\sdss_stars_100k.csv",
                     "C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\sdss_stars_100k.bin");
    return rc;
}

