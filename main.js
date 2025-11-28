let startTime;
let elapsed = 0;
let timerId = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// 時計を表示する関数
function updateDisplay() {
    const ms = elapsed % 1000;
    const sec = Math.floor(elapsed / 1000) % 60;
    const min = Math.floor(elapsed / 1000 / 60);

    display.textContent =
     `${String(min).padStart(2,"0")}:`+
     `${String(sec).padStart(2,"0")}:`+
     `${String(Math.floor(ms / 10)).padStart(2,"0")}`;
}

// スタート
startBtn.addEventListener("click", () => {
    if (timerId) return;

    startTime = Date.now() - elapsed;

    timerId = setInterval(() => {
        elapsed = Date.now() - startTime;
        updateDisplay();
    }, 10);
});

// ストップ
stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
});

// リセット
resetBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    elapsed = 0;
    updateDisplay();
});

// 最初の表示
updateDisplay();