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
    FILE *in = fopen("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\data_raw\\exoplanets.csv", "rb");
    FILE *out = fopen("C:\\tmp\\TITAN-Interactive-Cosmos-Lab\\public\\data\\exoplanets_real.bin", "wb");
    if (!in || !out) return 1;
    char line[512]; size_t n = 0;
    while (fgets(line, sizeof line, in)) {
        double ra=0, dec=0, dist=0, mag=12;
        if (line[0] < '0' || line[0] > '9') continue;
        if (sscanf(line, "%lf,%lf,%lf,%lf", &ra, &dec, &dist, &mag) < 3 || dist <= 0) continue;
        double rr = ra * M_PI / 180.0, dr = dec * M_PI / 180.0;
        double r = log10(1.0 + dist * 3.26156) * 520.0;
        TitanPoint16 p = { (float)(r*cos(dr)*cos(rr)), (float)(r*sin(dr)), (float)(-r*cos(dr)*sin(rr)), 45, 225, 210, 1 };
        fwrite(&p, sizeof p, 1, out); n++;
    }
    fclose(in); fclose(out);
    printf("[TITAN EXO PACKER] %zu exoplanetas -> exoplanets_real.bin (%zu B, %.2f ms)\n", n, n*sizeof(TitanPoint16), 1000.0*(clock()-t0)/CLOCKS_PER_SEC);
    return 0;
}
