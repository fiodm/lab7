
function getUniqueUsingSet(arr) {
  return [...new Set(arr)];
}

function getUniqueUsingFilter(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

function getUniqueUsingReduce(arr) {
  return arr.reduce((acc, item) => {
    if (!acc.includes(item)) acc.push(item);
    return acc;
  }, []);
}

console.log('=== Перевірка видалення дублікатів ===\n');
const test1 = [2, 1, 1, 3, 2];
console.log('Було:', test1);
console.log('Set:', getUniqueUsingSet(test1));
console.log('Filter:', getUniqueUsingFilter(test1));
console.log('Reduce:', getUniqueUsingReduce(test1));
console.log('Очікується: [2, 1, 3]\n');
const test2 = ['top', 'bottom', 'top', 'left'];
console.log('Було:', test2);
console.log('Set:', getUniqueUsingSet(test2));
console.log('Filter:', getUniqueUsingFilter(test2));
console.log('Reduce:', getUniqueUsingReduce(test2));
console.log('Очікується: ["top", "bottom", "left"]\n');
const test3 = [1, 2, 3, 4, 5];
console.log('Було:', test3);
console.log('Set:', getUniqueUsingSet(test3));
console.log('Filter:', getUniqueUsingFilter(test3));
console.log('Reduce:', getUniqueUsingReduce(test3));
console.log('Очікується: [1, 2, 3, 4, 5]\n');
const test4 = [];
console.log('Було:', test4);
console.log('Set:', getUniqueUsingSet(test4));
console.log('Filter:', getUniqueUsingFilter(test4));
console.log('Reduce:', getUniqueUsingReduce(test4));
console.log('Очікується: []\n');
const test5 = [5, 5, 5, 5];
console.log('Було:', test5);
console.log('Set:', getUniqueUsingSet(test5));
console.log('Filter:', getUniqueUsingFilter(test5));
console.log('Reduce:', getUniqueUsingReduce(test5));
console.log('Очікується: [5]\n');
const test6 = [1, '1', 2, '2', 1, 2, '1'];
console.log('Було:', test6);
console.log('Set:', getUniqueUsingSet(test6));
console.log('Filter:', getUniqueUsingFilter(test6));
console.log('Reduce:', getUniqueUsingReduce(test6));
console.log('Очікується: [1, "1", 2, "2"]\n');
