const modeButtons = document.querySelectorAll('.modeBtn');
const restartBtn = document.getElementById('restartBtn');
const clickBtn = document.getElementById('clickBtn');
const gameDiv = document.getElementById('game');
const resultDiv = document.getElementById('result');

const timeSpan = document.getElementById('time');
const clicksSpan = document.getElementById('clicks');
const kpsSpan = document.getElementById('kps');
const finalClicks = document.getElementById('finalClicks');
const finalKPS = document.getElementById('finalKPS');

let clicks = 0;
let timer;
let timeLeft;
let totalTime;

function startGame(seconds) {
    clicks = 0;
    timeLeft = seconds;
    totalTime = seconds;

    gameDiv.classList.remove('hidden');
    resultDiv.classList.add('hidden');

    timeSpan.textContent = timeLeft;
    clicksSpan.textContent = clicks;
    kpsSpan.textContent = "0";

    timer = setInterval(() => {
        timeLeft--;
        timeSpan.textContent = timeLeft;
        kpsSpan.textContent = ((clicks) / (totalTime - timeLeft || 1)).toFixed(2);

        if (timeLeft <= 0) endGame();
    }, 1000);
}

function clickCounter() {
    clicks++;
    clicksSpan.textContent = clicks;
}

function endGame() {
    clearInterval(timer);
    gameDiv.classList.add('hidden');
    resultDiv.classList.remove('hidden');

    finalClicks.textContent = clicks;
    finalKPS.textContent = (clicks / totalTime).toFixed(2);
}

modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        startGame(parseInt(btn.dataset.time));
    });
});

clickBtn.addEventListener('click', clickCounter);
restartBtn.addEventListener('click', () => startGame(totalTime));
