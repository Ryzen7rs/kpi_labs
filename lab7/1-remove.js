function removeElement(list, target) {
  for (const [idx, current] of list.entries()) {
    if (current === target) {
      list.splice(idx, 1);
    }
  }
}

module.exports = { removeElement };