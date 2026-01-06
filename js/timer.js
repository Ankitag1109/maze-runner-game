let time = 0;
let timerInterval;

function startTimer() {
  clearInterval(timerInterval);
  time = 0;
  timerInterval = setInterval(() => {
    document.getElementById("timer").innerText = `Time: ${time}s`;
    time++;
  }, 1000);
}
