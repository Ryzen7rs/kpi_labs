function unique(list) {
  const distinct = new Set(list);
  return [...distinct];
}

module.exports = { unique };