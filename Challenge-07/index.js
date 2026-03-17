let year = prompt("Enter a year:");

year = +year;

let isLeapYear = false;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  isLeapYear = true;
}

let p = document.createElement("p");

if (isLeapYear) {
  p.textContent = "The year is a leap year";
  p.style.color = "green";
} else {
  p.textContent = "The year is NOT a leap year";
  p.style.color = "red";
}

document.body.appendChild(p);
