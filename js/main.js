const mazeElement = document.getElementById("maze");
let gameStarted = false;

// Neon theme by default
document.body.classList.add("neon");

function renderMaze() {
  mazeElement.innerHTML = "";
  mazeElement.style.gridTemplateColumns = `repeat(${mazeSize}, 35px)`;

  mazeData.forEach((row, r) => {
    row.forEach((cell, c) => {
      const div = document.createElement("div");
      div.classList.add("cell");
      div.classList.add(cell === WALL ? "wall" : "path");

      if (r === goalPos.row && c === goalPos.col) div.classList.add("goal");
      if (r === playerPos.row && c === playerPos.col)
        div.classList.add("player");

      mazeElement.appendChild(div);
    });
  });
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function startLevel() {
  document.getElementById("level").innerText = `Level: ${level}`;
  generateMaze(mazeSize);
  initPlayer();
  renderMaze();
  startTimer();
}

function startGame() {
  document.getElementById("overlay").classList.add("hidden");
  gameStarted = true;

  startLevel();
}
