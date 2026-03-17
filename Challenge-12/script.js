const studyInput = document.getElementById("studyDuration");
const breakInput = document.getElementById("breakDuration");
const startButton = document.getElementById("startButton");

const savedStudy = localStorage.getItem("studyDuration");
const savedBreak = localStorage.getItem("breakDuration");

if (savedStudy) studyInput.value = savedStudy;
if (savedBreak) breakInput.value = savedBreak;

startButton.addEventListener("click", () => {
  const studyDuration = Number(studyInput.value);
  const breakDuration = Number(breakInput.value);

  if (!studyDuration || !breakDuration) {
    alert("Please enter both study and break durations.");
    return;
  }

  localStorage.setItem("studyDuration", studyDuration);
  localStorage.setItem("breakDuration", breakDuration);

  startTimer(studyDuration, breakDuration);

  var now = new Date();
  var date = now.toLocaleDateString();
  var time = now.toLocaleTimeString();

  savedSessions.push({
    date: date,
    time: time,
    study: studyDuration,
    break: breakDuration,
  });

  localStorage.setItem("sessionLog", JSON.stringify(savedSessions));
  renderLog();

  alert("Session started!");
});

let totalTime = 0;
let elapsedTime = 0;
let timerInterval;

function startTimer(studyDuration, breakDuration) {
  const progressBar = document.getElementById("progressBar");

  const studySeconds = studyDuration * 60;
  const breakSeconds = breakDuration * 60;
  const totalTime = studySeconds + breakSeconds;

  let elapsedTime = 0;
  let phase = "study";

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    elapsedTime++;

    var width = (elapsedTime / totalTime) * 100;
    progressBar.style.width = width + "%";

    if (phase === "study" && elapsedTime === studySeconds) {
      alert("Take a break.");
      phase = "break";
    }

    if (elapsedTime === totalTime) {
      clearInterval(timerInterval);
      alert("Break over!");
    }
  }, 1000);
}

const sessionLog = document.getElementById("sessionLog");

const savedSessions = JSON.parse(localStorage.getItem("sessionLog")) || [];
renderLog();

function renderLog() {
  sessionLog.innerHTML = "";

  for (var i = 0; i < savedSessions.length; i++) {
    var session = savedSessions[i];

    var li = document.createElement("li");

    li.textContent = `Date: ${session.date} Time: ${session.time} Study: ${session.study} min Break: ${session.break} min`;

    sessionLog.appendChild(li);
  }
}
