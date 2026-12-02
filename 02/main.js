const fs = require('fs');

const input = fs
  .readFileSync('sample.txt', 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const program = input[0].split('')

const path = "roygbv".split('')

const results = []
let prevPos = 0;

program.forEach(el => {
  const currentPos = path.indexOf(el)
  const diff = currentPos - prevPos;
  results.push(diff > 0 ? diff : diff + path.length)
  prevPos = currentPos
})

const result = results.reduce((acc, el) => acc+=el, 0);
console.log(results)
console.log(result)
