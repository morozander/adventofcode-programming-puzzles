// claude implementation
function countSquares(map) {
  const grid = map.trim().split(/\r?\n/);
  const R = grid.length, C = grid[0].length;
  const key = (r, c) => r * C + c;

  const trees = [];
  const set = new Set();
  grid.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      if (ch === "#") { trees.push([r, c]); set.add(key(r, c)); }
    })
  );

  const isTree = (r, c) => r >= 0 && r < R && c >= 0 && c < C && set.has(key(r, c));

  let found = 0;
  for (const [r1, c1] of trees) {
    for (const [r2, c2] of trees) {
      if (r1 === r2 && c1 === c2) continue;
      const dr = r2 - r1, dc = c2 - c1;
      // rotate (dr, dc) by 90°: (dc, -dr)
      if (isTree(r1 + dc, c1 - dr) && isTree(r2 + dc, c2 - dr)) found++;
    }
  }
  return found / 4; // each square is found once per side
}
