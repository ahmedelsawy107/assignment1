// 1
const num1 = Number("123") + 7;
console.log(num1);

// 2
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return "Valid";
}
console.log(checkFalsy(0));

// 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
}

// 4
const numbersArr = [1, 2, 3, 4, 5];
const evenNumbers = numbersArr.filter(num => num % 2 === 0);
console.log(evenNumbers);

// 5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

// 6
function getDayName(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid Day";
  }
}
console.log(getDayName(2));

// 7
const strArray = ["ah", "m", "ed"];
const lengthsArray = strArray.map(str => str.length)
console.log(lengthsArray)

// 8
function checkDivisibility(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both"
  }
  return "Not divisible by both"
}
console.log(checkDivisibility(15))

// 9
const square = num => num * num;
console.log(square(5))

// 10
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`
}
console.log(formatPerson({ name: "John", age: 25 }));

// 11
function sumNumbers(...numbers) {
  return numbers.reduce((total, current) => total + current, 0)
}
console.log(sumNumbers(1, 2, 3, 4, 5));

// 12
function delaySuccess() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Success");
    }, 3000)
  });
}
delaySuccess().then(message => console.log(message));

// 13
function findLargestNumber(arr) {
  return Math.max(...arr)
}
console.log(findLargestNumber([1, 3, 7, 2, 4]));

// 14
function getObjectKeys(obj) {
  return Object.values(obj);
}
console.log(getObjectKeys({ name: "John", age: 30 }))

// 15
function splitWords(str) {
  return str.split(" ")
}
console.log(splitWords("The quick brown fox"))