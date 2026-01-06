let level = 1;
let mazeSize = 7;

let mazeData = [];
let startPos = { row: 1, col: 1 };
let goalPos;

function generateMaze(size) {
  mazeData = Array(size)
    .fill()
    .map(() => Array(size).fill(WALL));

  function carve(r, c) {
    const directions = shuffle([
      [0, 2],
      [0, -2],
      [2, 0],
      [-2, 0],
    ]);

    directions.forEach(([dr, dc]) => {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr > 0 &&
        nc > 0 &&
        nr < size - 1 &&
        nc < size - 1 &&
        mazeData[nr][nc] === WALL
      ) {
        mazeData[nr][nc] = PATH;
        mazeData[r + dr / 2][c + dc / 2] = PATH;
        carve(nr, nc);
      }
    });
  }

  mazeData[1][1] = PATH;
  carve(1, 1);

  goalPos = { row: size - 2, col: size - 2 };
}
