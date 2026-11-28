function sumReduce(...values) {
  return values.reduce((acc, current) => acc + current, 0);
}

module.exports = { sumReduce };