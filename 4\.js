
function getDifference(arr1, arr2) {
    return arr1.filter(item => !arr2.includes(item));
}
function getDifferenceSet(arr1, arr2) {
    const set2 = new Set(arr2);
    return arr1.filter(item => !set2.has(item));
}
function getDifferenceReduce(arr1, arr2) {
    return arr1.reduce((acc, item) => {
        if (!arr2.includes(item)) acc.push(item);
        return acc;
    }, []);
}

console.log('=== Перевірка функції getDifference() ===\n');
const numsA = [7, -2, 10, 5, 0];
const numsB = [0, 10];
console.log('Було:', numsA);
console.log('Видаляємо елементи:', numsB);
console.log('filter:', getDifference(numsA, numsB));
console.log('Set:', getDifferenceSet(numsA, numsB));
console.log('reduce:', getDifferenceReduce(numsA, numsB));
console.log('Очікується: [7, -2, 5]\n');

const arrA = ['Beijing', 'Kiev'];
const arrB = ['Kiev', 'London', 'Baghdad'];
console.log('Було:', arrA);
console.log('Видаляємо елементи:', arrB);
console.log('filter:', getDifference(arrA, arrB));
console.log('Set:', getDifferenceSet(arrA, arrB));
console.log('reduce:', getDifferenceReduce(arrA, arrB));
console.log('Очікується: ["Beijing"]\n');

console.log('filter:', getDifference([1, 2, 3], [4, 5, 6]));
console.log('Очікується: [1, 2, 3]\n');

console.log('filter:', getDifference([1, 2, 3], [1, 2, 3]));
console.log('Очікується: []\n');
console.log('filter:', getDifference([], [1, 2, 3]));
console.log('Очікується: []\n');
console.log('filter:', getDifference([1, 2, 3], []));
console.log('Очікується: [1, 2, 3]\n');
console.log('filter:', getDifference([], []));
console.log('Очікується: []\n');
console.log('filter:', getDifference([1, 2, 2, 3, 3, 3], [2]));
console.log('Очікується: [1, 3, 3, 3]\n');
console.log('filter:', getDifference(['a', 'b', 'c', 'd', 'e'], ['b', 'd', 'f']));
console.log('Очікується: ["a", "c", "e"]');
