function compose(...steps) {
  for (const step of steps) {
    if (typeof step !== 'function') {
      throw new Error('All arguments must be functions');
    }
  }

  const listeners = [];

  const composed = (initialValue) => {
    if (steps.length === 0) {
      return initialValue;
    }

    try {
      return steps.reduceRight((acc, step) => step(acc), initialValue);
    } catch (err) {
      for (const notify of listeners) {
        notify(err);
      }
      return undefined;
    }
  };

  composed.on = (eventName, callback) => {
    if (eventName === 'error') {
      listeners.push(callback);
    }
  };

  return composed;
}

module.exports = { compose };