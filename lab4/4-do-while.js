function sumDoWhile(...numbers) {
  if (numbers.length === 0) {
    return 0;
  }

  let total = 0;
  let idx = 0;

  do {
    total += numbers[idx];
    idx++;
  } while (idx < numbers.length);

  return total;
}

module.exports = { sumDoWhile };