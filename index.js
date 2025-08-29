// function

function sayHello(name) {
  return `Hello ${name}`;
}

console.log(sayHello("Nazbyike"));
console.log(sayHello("Nurel"));
console.log(sayHello("Umar"));
console.log(sayHello("Akmat"));

// ( + ), ( - ), ( * ), ( / )
// let a = 4;
// let b = 5;
// let result = a + b;
// console.log(result);

function twoSumNumber(a, b) {
  return a + b;
}

console.log(twoSumNumber(10, 10));
console.log(twoSumNumber(20, 10));
console.log(twoSumNumber(30, 10));
console.log(twoSumNumber(35, 35));

// console.log("hhh")

function sumArray(array) {
  return array.reduce((acc, cur) => cur + acc, 0);
}

console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), "-----");
console.log(sumArray([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]), "+++++++");

// [1,2,3,4,5,6,7,8,9,10]
// [10,20,30,40,50,60,70,80,90,100]

function calculateAverage(arr) {
  let sum = arr.reduce((acc, cur) => acc + cur, 0);

  return sum / arr.length;
}
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(arr);

console.log(calculateAverage([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

dsjsd
dsd