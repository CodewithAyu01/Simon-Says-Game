const colors = ["green", "red", "yellow", "blue"];
const keyToColor = { "1": "green", "2": "red", "3": "yellow", "4": "blue" };

let gamePattern = [];
let userPattern = [];
let level = 0;
let started = false;
let locked = true; // true whenever clicks shouldn't count (idle or playback)

const levelTitle = document.getElementById("level-title");
const bestScoreEl = document.getElementById("best-score");
const messageEl = document.getElementById("message");
const startBtn = document.getElementById("start-btn");
const gameContainer = document.getElementById("game-container");

let bestScore = Number(localStorage.getItem("simonBestScore")) || 0;
bestScoreEl.textContent = bestScore;

// ---------- helpers ----------
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function setMessage(text) {
  messageEl.textContent = text;
}

function setLocked(isLocked) {
  locked = isLocked;
  gameContainer.classList.toggle("locked", isLocked);
}

// ---------- start ----------
startBtn.addEventListener("click", () => {
  if (started) return; // ignore repeat clicks while a round is in progress
  started = true;
  startBtn.disabled = true;
  level = 0;
  gamePattern = [];
  userPattern = [];
  nextSequence();
});

// ---------- user input ----------
gameContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".color-button");
  if (!btn || locked) return; // ignore clicks before start / mid-playback
  handleUserChoice(btn.id);
});

document.addEventListener("keydown", (e) => {
  const color = keyToColor[e.key];
  if (!color || locked) return;
  handleUserChoice(color);
});

function handleUserChoice(color) {
  userPattern.push(color);
  playSound(color);
  animatePress(color);
  checkAnswer(userPattern.length - 1);
}

// ---------- game flow ----------
function nextSequence() {
  userPattern = [];
  level++;
  levelTitle.textContent = level;

  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  gamePattern.push(randomColor);

  playSequence();
}

async function playSequence() {
  setLocked(true);
  setMessage("Watch carefully…");
  await delay(500);

  for (const color of gamePattern) {
    await flashColor(color);
    await delay(200);
  }

  setMessage("Your turn!");
  setLocked(false);
}

function flashColor(color) {
  return new Promise((resolve) => {
    const button = document.getElementById(color);
    button.classList.add("active");
    playSound(color);
    setTimeout(() => {
      button.classList.remove("active");
      resolve();
    }, 400);
  });
}

function playSound(color) {
  const sound = document.getElementById(color + "-sound");
  if (!sound) return;
  sound.currentTime = 0; // allows rapid repeat clicks to replay from the start
  sound.play().catch(() => {
    /* autoplay/interaction restrictions can reject this harmlessly */
  });
}

function animatePress(color) {
  const button = document.getElementById(color);
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 150);
}

function checkAnswer(index) {
  if (gamePattern[index] !== userPattern[index]) {
    gameOver();
    return;
  }

  if (userPattern.length === gamePattern.length) {
    setLocked(true);
    setMessage("Nice! Get ready for the next one…");
    setTimeout(() => nextSequence(), 900);
  }
}

function gameOver() {
  const sound = document.getElementById("wrong-sound");
  sound.currentTime = 0;
  sound.play().catch(() => {});

  const finalLevel = level - 1; // last level the player actually completed
  let record = "";
  if (finalLevel > bestScore) {
    bestScore = finalLevel;
    localStorage.setItem("simonBestScore", String(bestScore));
    bestScoreEl.textContent = bestScore;
    record = " New best score!";
  }

  setMessage(`Game over — you reached level ${finalLevel}.${record} Press Start to retry.`);
  levelTitle.textContent = "0";
  gamePattern = [];
  userPattern = [];
  level = 0;
  started = false;
  startBtn.disabled = false;
  setLocked(true);
}
