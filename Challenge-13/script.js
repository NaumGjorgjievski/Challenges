const descriptionInput = document.getElementById("taskDescription");
const timeInput = document.getElementById("taskTime");
const dateInput = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

function displayCurrentDate() {
  const date = new Date();
  const dayName = date.toLocaleDateString("en-GB", { weekday: "long" });
  const day = date.getDate();
  const month = date.toLocaleDateString("en-GB", { month: "long" });
  const year = date.getFullYear();

  document.getElementById(
    "currentDate"
  ).textContent = `Today is ${dayName} ${day} ${month} ${year}`;
}

function createTaskElement(task) {
  const todayString = new Date().toISOString().split("T")[0];

  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center task";
  li.textContent = `${task.date} at ${task.time} : ${task.description}`;

  li.dataset.task = JSON.stringify(task);

  if (task.date === todayString) li.classList.add("highlight-current-date");
  if (task.date < todayString) li.classList.add("highlight-past-date");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Remove";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.appendChild(deleteBtn);
  return li;
}

function addTask() {
  const description = descriptionInput.value.trim();
  const time = timeInput.value;
  const date = dateInput.value;

  if (!description || !time || !date) {
    alert("Please fill in all fields");
    return;
  }

  const task = { description, time, date };
  const li = createTaskElement(task);
  taskList.appendChild(li);

  descriptionInput.value = "";
  timeInput.value = "";
  dateInput.value = "";

  saveTasks();
}

function saveTasks() {
  const tasksArray = [];

  document.querySelectorAll(".task").forEach((li) => {
    const task = JSON.parse(li.dataset.task);
    tasksArray.push(task);
  });

  localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  displayCurrentDate();
  loadTasks();
});
