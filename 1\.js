
function removeItem(list, value) {
  const idx = list.indexOf(value);
  if (idx >= 0) {
    list.splice(idx, 1);
  }
}

console.log("=== Перевірка роботи removeItem() ===\n");
console.log("Тест 1: Видалення числа");
const t1 = [2, 4, 6, 8, 10, 12, 14];
console.log("Було :", t1);
removeItem(t1, 10);
console.log("Стало:", t1);
console.log("Очікування: [2, 4, 6, 8, 12, 14]\n");
console.log("Тест 2: Робота з рядками");
const cities = ["Kiev", "Beijing", "Saratov", "Berlin"];
console.log("Було :", cities);
removeItem(cities, "Lima");
console.log("Після видалення неіснуючого елемента:", cities);
removeItem(cities, "Berlin");
console.log("Після видалення 'Berlin':", cities);
console.log('Очікування: ["Kiev", "Beijing", "Saratov"]\n');
console.log("Тест 3: Видалення першого елемента");
const t3 = [10, 20, 30, 40];
console.log("Було :", t3);
removeItem(t3, 10);
console.log("Стало:", t3);
console.log("Очікування: [20, 30, 40]\n");
console.log("Тест 4: Видалення останнього елемента");
const t4 = ["a", "b", "c", "d"];
console.log("Було :", t4);
removeItem(t4, "d");
console.log("Стало:", t4);
console.log('Очікування: ["a", "b", "c"]\n');
console.log("Тест 5: Видалення того, чого немає");
const t5 = [1, 2, 3];
console.log("Було :", t5);
removeItem(t5, 999);
console.log("Стало:", t5);
console.log("Очікування: [1, 2, 3]\n");
console.log("Тест 6: Масив з дублікатами");
const t6 = [1, 2, 3, 2, 4, 2];
console.log("Було :", t6);
removeItem(t6, 2);
console.log("Стало:", t6);
console.log("Очікування: [1, 3, 2, 4, 2]\n");
