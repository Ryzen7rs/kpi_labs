function array() {
  const storage = [];

  const atIndex = (idx) => storage[idx];
  atIndex.push = (item) => storage.push(item);
  atIndex.pop = () => storage.pop();

  return atIndex;
}

module.exports = { array };