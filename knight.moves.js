const KNIGHT_MOVES = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

function isValidSquare(square) {
  if (!Array.isArray(square) || square.length !== 2) {
    return false;
  }

  const [x, y] = square;
  return (
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    x <= 7 &&
    y >= 0 &&
    y <= 7
  );
}

export function knightMoves(start, end) {
  if (!isValidSquare(start) || !isValidSquare(end)) {
    throw new RangeError("Start and end squares must be [x, y] inside 0..7.");
  }

  const queue = [[start]];
  const claimed = new Set([`${start[0]},${start[1]}`]);
  let index = 0;

  while (index < queue.length) {
    const path = queue[index++];
    const [x, y] = path[path.length - 1];

    if (x === end[0] && y === end[1]) {
      const moves = path.length - 1;
      const steps = path.map(([px, py]) => `  [${px},${py}]`).join("\n");
      console.log(`You made it in ${moves} moves!  Here's your path:\n${steps}`);
      return path;
    }

    for (const [dx, dy] of KNIGHT_MOVES) {
      const nextX = x + dx;
      const nextY = y + dy;
      const key = `${nextX},${nextY}`;

      if (!isValidSquare([nextX, nextY]) || claimed.has(key)) {
        continue;
      }

      claimed.add(key);
      queue.push([...path, [nextX, nextY]]);
    }
  }

  return [];
}