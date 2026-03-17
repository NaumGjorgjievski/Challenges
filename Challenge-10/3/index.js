const number = [2, 3, 4, 5, 6, 7, 8, 9, 10];

function isPrime(number) {
  if (number <= 1) return false;

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}

console.log(number.map(isPrime));
