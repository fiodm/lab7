
function deleteFromArray(arr, ...values) {
  for (const val of values) {
    let idx = arr.indexOf(val);
    while (idx !== -1) {
      arr.splice(idx, 1);
      idx = arr.indexOf(val);
    }
  }
}

console.log('=== Перевірка роботи deleteFromArray() ===\n');
console.log('Тест 1: Видалення чисел');
const nums = [3, 6, 9, 12, 15, 18, 21];
console.log('Було:', nums);
deleteFromArray(nums, 15, 3, 18);
console.log('Стало:', nums);
console.log('Очікується: [6, 9, 12, 21]\n');
console.log('Тест 2: Видалення рядків, яких може не бути');
const cities = ['Madrid', 'Vienna', 'Tokyo', 'Amsterdam'];
console.log('Було:', cities);
deleteFromArray(cities, 'Lima', 'Berlin', 'Kiev');
console.log('Стало:', cities);
console.log('Очікується: ["Madrid", "Vienna", "Tokyo", "Amsterdam"]\n');
console.log('Тест 3: Повне очищення масиву');
const arr3 = [10, 20, 30];
console.log('Було:', arr3);
deleteFromArray(arr3, 10, 20, 30);
console.log('Стало:', arr3);
console.log('Очікується: []\n');
console.log('Тест 4: Видалення всіх дублікатів');
const arr4 = [1, 2, 2, 3, 2, 4, 2, 5];
console.log('Було:', arr4);
deleteFromArray(arr4, 2);
console.log('Стало:', arr4);
console.log('Очікується: [1, 3, 4, 5]\n');
console.log('Тест 5: Видалення елементів, яких немає');
const arr5 = ['apple', 'banana', 'orange'];
console.log('Було:', arr5);
deleteFromArray(arr5, 'grape', 'melon');
console.log('Стало:', arr5);
console.log('Очікується: ["apple", "banana", "orange"]\n');
console.log('Тест 6: Повторювані параметри');
const arr6 = [1, 2, 3, 4, 5];
console.log('Було:
