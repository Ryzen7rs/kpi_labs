function ensureAllFunctions(items) {
  for (const item of items) {
    if (typeof item !== 'function') {
      throw new Error('All arguments must be functions');
    }
  }
}

function seq(...sequence) {
  const tail = sequence.at(-1);

  if (typeof tail === 'number') {
    const steps = sequence.slice(0, -1);
    ensureAllFunctions(steps);
    return steps.reduceRight((acc, step) => step(acc), tail);
  }

  ensureAllFunctions(sequence);

  return (...nextSteps) => seq(...sequence, ...nextSteps);
}

module.exports = { seq };