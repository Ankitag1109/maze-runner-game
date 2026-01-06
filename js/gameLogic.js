// Global audio variables
let audioUnlocked = false;

function unlockAudio() {
  if (!audioUnlocked) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContextClass();
    audioCtx.resume().then(() => {
      console.log("Audio unlocked ✅");
      audioUnlocked = true;
    });
  }
}

let soundOn = true;
let moveSound, winSound;

// Initialize sounds after DOM is loaded
window.addEventListener("DOMContentLoaded", () => {
  moveSound = new Audio("assets/sounds/win2.wav");
  winSound = new Audio("assets/sounds/win2.wav");
  moveSound.preload = "auto";
  winSound.preload = "auto";
});

// Toggle sound button
function toggleSound() {
  soundOn = !soundOn;
  if (event) event.target.style.opacity = soundOn ? "1" : "0.5";
}

// Safe play helper
function playSound(audio) {
  if (soundOn) {
    audio.currentTime = 0;
    audio.play().catch((err) => console.log("Audio blocked:", err));
  }
}

// Move player
function movePlayer(newRow, newCol) {
  if (!gameStarted || !playerPos) return;
  if (mazeData[newRow][newCol] === WALL) return;

  playerPos.row = newRow;
  playerPos.col = newCol;

  playSound(moveSound);
  renderMaze();
  checkWin();
}

// Check win
function checkWin() {
  if (playerPos.row === goalPos.row && playerPos.col === goalPos.col) {
    clearInterval(timerInterval);

    const maze = document.getElementById("maze");
    maze.classList.add("win");

    playSound(winSound);

    setTimeout(() => {
      maze.classList.remove("win");
      level++;
      mazeSize += 2;
      startLevel();
    }, 900);
  }
}
