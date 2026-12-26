#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <time.h>
#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif
typedef struct { float x, y, z; uint8_t r, g, b, kind; } TitanPoint16;
int main(void) {
    clock_t t0 = clock();
    FILE *in = fopen("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\data_raw\\sdss_galaxies.csv", "rb");
    FILE *out = fopen("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\sdss_50k.bin", "wb");
    if (!in || !out) return 1;
    char line[256]; size_t n = 0;
    while (fgets(line, sizeof line, in)) {
        if (line[0] < '0' || line[0] > '9') continue;
        double ra = 0, dec = 0, z = 0;
        if (sscanf(line, "%lf,%lf,%lf", &ra, &dec, &z) < 3 || z <= 0) continue;
        double rr = ra * M_PI / 180.0, dr = dec * M_PI / 180.0;
        /* Place real redshift z in deep cosmological shell (3,800 .. 26,000 u) */
        double rad = 3800.0 + (z / 0.8) * 22200.0;
        double zn = z / 0.8; if (zn > 1.0) zn = 1.0;
        uint8_t cr = (uint8_t)(110 + 145 * zn);
        uint8_t cg = (uint8_t)(210 - 115 * zn);
        uint8_t cb = (uint8_t)(255 - 165 * zn);
        TitanPoint16 p = { (float)(rad*cos(dr)*cos(rr)), (float)(rad*sin(dr)), (float)(-rad*cos(dr)*sin(rr)), cr, cg, cb, 2 };
        fwrite(&p, sizeof p, 1, out); n++;
    }
    fclose(in); fclose(out);
    printf("[TITAN SDSS PACKER] %zu galaxias reales -> sdss_50k.bin (%zu B, %.2f ms)\n", n, n*sizeof(TitanPoint16), 1000.0*(clock()-t0)/CLOCKS_PER_SEC);
    return 0;
}
