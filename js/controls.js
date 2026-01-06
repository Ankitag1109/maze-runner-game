document.addEventListener("keydown", (e) => {
  // Don't do anything if game hasn't started or playerPos is not initialized
  if (!gameStarted || !playerPos) return;

  const { row, col } = playerPos;

  switch (e.key) {
    case "ArrowUp":
      movePlayer(row - 1, col);
      break;
    case "ArrowDown":
      movePlayer(row + 1, col);
      break;
    case "ArrowLeft":
      movePlayer(row, col - 1);
      break;
    case "ArrowRight":
      movePlayer(row, col + 1);
      break;
  }
});
