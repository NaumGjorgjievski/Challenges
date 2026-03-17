let grade = prompt("Please enter your points");

grade = parseFloat(grade);

let heading = document.createElement("h1");

if (grade >= 90 && grade <= 100) {
  heading.textContent = "Your grade is A";
  heading.style.color = "green";
} else if (grade >= 80 && grade < 90) {
  heading.textContent = "Your grade is B";
  heading.style.color = "blue";
} else if (grade >= 70 && grade < 80) {
  heading.textContent = "Your grade is C";
  heading.style.color = "yellow";
} else if (grade >= 60 && grade < 70) {
  heading.textContent = "Your grade is D";
  heading.style.color = "orange";
} else if (grade >= 0 && grade < 60) {
  heading.textContent = "Your grade is F";
  heading.style.color = "red";
}

document.body.appendChild(heading);
