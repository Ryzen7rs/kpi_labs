function contract(targetFn, ...signatures) {
  return function (...params) {
    for (const [idx, param] of params.entries()) {
      const expectedType = signatures[idx].name.toLowerCase();
      if (typeof param !== expectedType) {
        throw new TypeError(`Argument ${idx + 1} must be of type ${expectedType}`);
      }
    }

    const output = targetFn(...params);
    const expectedReturn = signatures.at(-1).name.toLowerCase();
    if (typeof output !== expectedReturn) {
      throw new TypeError(`Return value must be of type ${expectedReturn}`);
    }

    return output;
  };
}

module.exports = { contract };