const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const themeToggle = document.getElementById('themeToggle');
const lapsContainer = document.getElementById('laps');

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let interval = null;
let running = false;

function updateDisplay() {
  let h = hours < 10 ? '0' + hours : hours;
  let m = minutes < 10 ? '0' + minutes : minutes;
  let s = seconds < 10 ? '0' + seconds : seconds;
  let ms = milliseconds < 10 ? '00' + milliseconds : milliseconds < 100 ? '0' + milliseconds : milliseconds;
  timerDisplay.textContent = `${h}:${m}:${s}.${ms}`;
}

function startTimer() {
  if (!running) {
    running = true;
    interval = setInterval(() => {
      milliseconds += 10;
      if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);
  }
}

function stopTimer() {
  running = false;
  clearInterval(interval);
}

function resetTimer() {
  running = false;
  clearInterval(interval);
  hours = 0;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
  lapsContainer.innerHTML = '';
}

function addLap() {
  if (running) {
    const li = document.createElement('li');
    li.textContent = timerDisplay.textContent;
    lapsContainer.appendChild(li);
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? 'Light' : 'Dark';
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', addLap);
themeToggle.addEventListener('click', toggleTheme);