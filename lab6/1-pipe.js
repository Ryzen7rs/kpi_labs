const inc = (n) => n + 1;
const twice = (n) => n * 2;
const cube = (n) => n ** 3;

function pipe(...pipeline) {
  for (const stage of pipeline) {
    if (typeof stage !== 'function') {
      throw new Error('All arguments must be functions');
    }
  }

  return (input) => pipeline.reduce((acc, stage) => stage(acc), input);
}

const f = pipe(inc, twice, cube);
const f2 = pipe(inc, inc);
console.log(f(5));
console.log(f2(7));

module.exports = { pipe };