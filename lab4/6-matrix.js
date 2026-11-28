function max(matrix) {
  let highest = matrix[0][0];

  for (const line of matrix) {
    for (const item of line) {
      if (item > highest) {
        highest = item;
      }
    }
  }

  return highest;
}

module.exports = { max };