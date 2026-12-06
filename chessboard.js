export const BOARD_SIZE = 8;

export const KNIGHT_MOVES = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

export function isValidSquare(square) {
  if (!Array.isArray(square) || square.length !== 2) {
    return false;
  }

  const [x, y] = square;
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    x < BOARD_SIZE &&
    y >= 0 &&
    y < BOARD_SIZE
  );
}

export function squareKey([x, y]) {
  return `${x},${y}`;
}

export function getNextSquares([x, y], claimed = new Set()) {
  const candidates = [];

  for (const [dx, dy] of KNIGHT_MOVES) {
    const next = [x + dx, y + dy];
    const key = squareKey(next);

    if (isValidSquare(next) && !claimed.has(key)) {
      candidates.push(next);
    }
  }

  return candidates;
}

export function renderBoard(path = [], target = null) {
  const visited = new Set(path.map(squareKey));
  const startKey = path.length > 0 ? squareKey(path[0]) : null;
  const endKey = target ? squareKey(target) : null;
  const rows = [];

  for (let y = BOARD_SIZE - 1; y >= 0; y--) {
    const cells = [];
    for (let x = 0; x < BOARD_SIZE; x++) {
      const key = squareKey([x, y]);
      if (key === startKey) {
        cells.push("S");
      } else if (key === endKey) {
        cells.push("X");
      } else if (visited.has(key)) {
        cells.push("*");
      } else {
        cells.push(".");
      }
    }
    rows.push(`${y}  ${cells.join(" ")}`);
  }

  rows.push("   0 1 2 3 4 5 6 7");
  return rows.join("\n");
}