const fs = require('fs');

const input = fs
  .readFileSync('sample.txt', 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const program = input[0].split('')

const path = "roygbv".split('')

const find = (program) => {
  const results = []
  let prevPos = 0;

  program.forEach(el => {
    const currentPos = path.indexOf(el)
    const diff = currentPos - prevPos;
    results.push(diff > 0 ? diff : diff + path.length)
    prevPos = currentPos
  })
  const result = results.reduce((acc, el) => acc+=el, 0);

  return result
}

const result = find(program)
console.log(result)

//-------#part2#---------//

const new_program = program
  .map((el) => {
    const idx = path.indexOf(el);
    const weight = idx === 0 ? idx + path.length : idx;
    return { el, weight };
  })
  .sort((a, b) => b.weight - a.weight)
  .map((item) => item.el);

const result2 = find(new_program)
console.log(result2)

