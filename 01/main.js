const fs = require('fs');

const input = fs
  .readFileSync('sample.txt', 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const numbers = input.map((line) => parseInt(line, 10));

const three_elements = (numbers, dir) => {
  const map = new Map();

  numbers.forEach((num) => {
    if (map.has(num)) {
      map.set(num, map.get(num) + 1);
    } else {
      map.set(num, 1);
    }
  });

  const sorted = [...map].sort((x, y) => dir === "desc" ? y[1] - x[1] : x[1] - y[1] );

  const result = sorted.slice(0,3).reduce((acc, el) => {
    const [x, _] = el;
    acc *= x
    return acc
  }, 1)

  return result
}

const part1 = three_elements(numbers, "desc")
console.log(part1)

const part2 = three_elements(numbers, "asc")
console.log(part2)