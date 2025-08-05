// merge_sort.js
// Merge Sort algoritması uygulanmaktadır.

// Merge Sort algoritması
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

// İki sıralı diziyi birleştirme fonksiyonu
function merge(left, right) {
    const result = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    // Kalan elemanları ekle
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Test dizisi
const array = [16, 21, 11, 8, 12, 22];
const sortedArray = mergeSort(array);
console.log("Sıralanmış dizi:", sortedArray);
