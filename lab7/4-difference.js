function difference(source, excluded) {
  const excludedSet = new Set(excluded);
  return source.filter((item) => !excludedSet.has(item));
}

module.exports = { difference };