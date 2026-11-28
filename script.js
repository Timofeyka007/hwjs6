console.log("--- Завдання 1 ---");
let count = 1;
while (count <= 10) {
  console.log(count);
  count++;
}

console.log("--- Завдання 2 ---");
for (let i = 2; i <= 20; i++) {
  if (i % 2 !== 0) {
    continue; // пропускаємо непарні
  }
  console.log(i);
}

console.log("--- Завдання 3 ---");
const number = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${number} * ${i} = ${number * i}`);
}

console.log("--- Завдання 4 ---");
const n = 8;
for (let i = 1; ; i++) {
  if (i >= n) {
    break; // завершуємо цикл, коли досягли або перевищили n
  }
  console.log(i);
}

console.log("--- Завдання 5 ---");
let num = 1;
while (num <= 20) {
  if (num % 3 === 0) {
    num++; // збільшуємо лічильник перед continue, щоб уникнути нескінченного циклу
    continue;
  }
  console.log(num);
  num++;
}
