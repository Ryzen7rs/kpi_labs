function iterate(target, handler) {
  for (const prop in target) {
    handler(prop, target[prop], target);
  }
}

module.exports = { iterate };