let arrayOfNumbers = [];

for (let i = 0; i < 5; i++) {
  let number = +prompt("Enter a number:");
  arrayOfNumbers.push(number);
}

console.log("Original array:", arrayOfNumbers);

function transformArray(arr) {
  let arrayOfNumbers2 = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] <= 10) {
      arrayOfNumbers2.push(arr[i] * 2);
    } else {
      arrayOfNumbers2.push(arr[i] * 4);
    }
  }

  return arrayOfNumbers2;
}

let transformedArray = transformArray(arrayOfNumbers);

console.log("Transformed array:", transformedArray);
