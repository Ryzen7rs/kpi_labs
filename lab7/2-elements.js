const { removeElement } = require('./1-remove.js');

function removeElements(list, ...targets) {
  for (const target of targets) {
    removeElement(list, target);
  }
}

module.exports = { removeElements };