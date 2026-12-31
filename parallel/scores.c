#include <stdio.h>
#include <omp.h>

int main(void) {
    int scores[5] = {7, 8, 6, 9, 5};
    int sum = 0;

    #pragma omp parallel for reduction(+:sum)
    for (int i = 0; i < 5; i++) {
        printf("Thread %d: score %d\n", omp_get_thread_num(), scores[i]);
        sum += scores[i];
    }

    printf("Average = %.1f\n", sum / 5.0);
    return 0;
}
