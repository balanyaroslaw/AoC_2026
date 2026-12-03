const fs = require('fs');

const input = fs
  .readFileSync('sample.txt', 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const matrix = input.map(el => el.split(''))
let coords = []
for(let i = 0; i < matrix.length; i++){
  for(let j = 0; j < matrix.length; j++){
    if(matrix[i][j] === "#"){
      coords.push([i, j])
    }
  }
}

coords = coords.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

const find_dest = (coord1, coord2) => {
  return Math.abs(coord2[0] - coord1[0]) + Math.abs(coord2[1] - coord1[1]);
}

const find_new_coords = (coord, dest) => {
  const dir = [[0, 0], [1, 0], [0, 1], [1, 1]]
  const new_coords = dir.map((d) => [
    coord[0] + d[0] * dest,
    coord[1] + d[1] * dest,
  ]);
  return {coord, new_coords}
}

const coords_exist = (coords, square_coords) => {
  return square_coords.every(([x, y]) =>
    coords.some(([cx, cy]) => cx === x && cy === y)
  );
}

const coords_dest = []
for(let i = 0; i < coords.length; i++){
  let dests = []
  for(let j = 0; j < coords.length; j++) {
    if(i === j) continue
    let dest = find_dest(coords[j], coords[i])
    if(coords[i][0] === coords[j][0])
      dests.push(dest)
  }
  coords_dest.push({ 'coord': coords[i], 'dest': [...new Set(dests)] });
  dests = []
}

const new_coords = coords_dest.flatMap((cd) =>
  cd.dest.map((d) => find_new_coords(cd.coord, d))
);
console.log(coords)
let count = 0;
new_coords.forEach(nc => {
  console.log(nc.coord + " " + nc.new_coords + " " + coords_exist(coords, nc.new_coords))
  if(coords_exist(coords, nc.new_coords)) count++
})

console.log(count)

