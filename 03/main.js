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
const coords_set = new Set(coords.map(([x, y]) => `${x},${y}`))
const find_vector = (coord1, coord2) => {
  return [coord2[0] - coord1[0], coord2[1] - coord1[1]];
}

const find_new_coords = (coord1, coord2) => {
  const [dr, dc] = find_vector(coord1, coord2)
  const new_coords = [
    [coord2[0] - dc, coord2[1] + dr],
    [coord1[0] - dc, coord1[1] + dr],
  ]
  return {coord1, coord2, new_coords}
}

const coords_exist = (set, square_coords) => {
  return square_coords.every(([x, y]) => set.has(`${x},${y}`));
}

let count = 0;
for(let i = 0; i < coords.length; i++){
  for(let j = 0; j < coords.length; j++){
    if(i === j) continue
    const [dr, dc] = find_vector(coords[i], coords[j])
    if(dr > 0 && dc >= 0){
      const nc = find_new_coords(coords[i], coords[j])
      if(coords_exist(coords_set, nc.new_coords)) count++
    }
  }
}

console.log(count)

