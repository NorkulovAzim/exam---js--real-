// (1 -masala) 2 xonali son berilgan. Uning raqamlari yig'indisi aniqlovchi dastur.//

// let num1 = 11;

// let sum1 = Math.floor(num1 % 10);
// let sum2 = Math.floor(num1 / 10);

// let total = sum1 + sum2;
// console.log("Ikkalasini yig'indisi: " + total);

// (2 - masala) Musbat butun son berilgan. Jumlani rostlikka tekshiring. "Berilgan son uch xonali toq". Agar jumla rost bo'lsa true aks xolda false.

// let a = 123;

// if (a % 2 !== 0 && a > 99) {
//   console.log("true");
// } else if (a % 2 === 0 && a > 99) {
//   console.log("false");
// } else {
//   console.log("false");
// }

// (3 - masala) 3 ta son berilgan, shu sonlarni avval kichigini, song kattasini ekranga chiqaring//

// let a = 1;
// let b = 2;
// let c = 3;

// if (a < b && a < c) {
//   console.log("Eng kichik son bu: " + a);
// } else if (a > c && b > c) {
//   console.log("Eng kichik son bu: " + c);
// } else {
//   console.log("Eng kichik son bu: " + b);
// }

// if (a > b && a > c) {
//   console.log("Eng katta son bu: " + a);
// } else if (a < b && b > c) {
//   console.log("Eng katta son bu: " + b);
// } else {
//   console.log("Eng katta son bu: " + c);
// }

// (4-masala) A,B haqiqiy va amal berilgan. A va B sonlari ustida quyidagi arifmetik amallarni bajaruvchi programma tuzing: +, -, /, *, **, %
// let a = 4;
// let b = 5;

// let operator = "%";

// switch (operator) {
//   case "-":
//     console.log(Math.abs(a - b));
//     break;

//   case "+":
//     console.log(a + b);
//     break;

//   case "*":
//     console.log(a * b);
//     break;

//   case "/":
//     console.log(a / b);
//     break;

//   case "**":
//     console.log(a ** b);
//     break;

//   case "%":
//     console.log(a % b);
//     break;

//   default:
//     console.log("BUnday operator yoq");
// }

// (5 - masala) a va b sonlari berilgan (a < b). a dan b gacha sonlarni kvadratini yigindisini hisoblash

// let a = 2;
// let b = 3;
// let sum5 = 0;

// for (let i = 1; i <= b; i++) {
//   let multi = a ** i;
//   sum5 += multi;
//   console.log(sum5);
// }

//(6 - masala) "n" butun son va "a" haqiqiy soni berilgan. Bir sikldan foydalanib a sonini 1 dan n gacha barcha darajalarini chiqaruvchi dastur.

// let n = 50;
// let a = 1;

// while (a < n) {
//   a *= 2;
//   console.log(a);
// }

//(7 - masala) n ta elementdan tashkil topgan array va k butun son berilgan. Array elementlari orasidan indeksi k soniga karralilarini chiqaruvchi programma tuzilsin.//

// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// let k = 2;

// // let multi = []; //(<--test)//

// for (let i = 1; i <= arr[i]; i++) {
//   let multi = arr[i] % 2;
//   console.log(arr[i]);
// }
