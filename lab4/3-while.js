function sumWhile(...items) {
  let result = 0;
  let index = 0;

  while (index < items.length) {
    result += items[index];
    index++;
  }

  return result;
}

module.exports = { sumWhile };