let count = 0;
let interval = null;

const counter = document.getElementById("counter");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

startBtn.addEventListener("click", () => {
  if (interval !== null) return;

  interval = setInterval(() => {
    count++;
    counter.textContent = count;
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});