let playerPos;

function initPlayer() {
  playerPos = { ...startPos };
}

function movePlayer(newRow, newCol) {
  if (!gameStarted) return;
  if (mazeData[newRow][newCol] === WALL) return;

  playerPos.row = newRow;
  playerPos.col = newCol;

  if (soundOn) moveSound.play();

  renderMaze();
  checkWin();
}
