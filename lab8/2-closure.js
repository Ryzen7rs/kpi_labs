function store(secret) {
  return function () {
    return secret;
  };
}

module.exports = { store };