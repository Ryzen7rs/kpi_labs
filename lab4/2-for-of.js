function sumForOf(...values) {
  let total = 0;

  for (const item of values) {
    total += item;
  }

  return total;
}

module.exports = { sumForOf };