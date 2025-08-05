# Merge Sort Projesi

## Proje 2: Merge Sort

### Verilen Dizi
`[16, 21, 11, 8, 12, 22]`

### Aşamalar
1. Böl: [16, 21, 11] ve [8, 12, 22]
2. [16, 21, 11] → [16] + [21, 11] → [16] + [11, 21] → [11, 16, 21]
3. [8, 12, 22] → [8] + [12, 22] → [8] + [12, 22] → [8, 12, 22]
4. Son Birleştirme: [11, 16, 21] + [8, 12, 22] → [8, 11, 12, 16, 21, 22]

### Big-O Gösterimi
- Best Case: O(n log n)
- Worst Case: O(n log n)
- Average Case: O(n log n)
