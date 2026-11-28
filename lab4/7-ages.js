function ages(persons) {
  const lifespans = {};

  for (const key in persons) {
    const person = persons[key];
    lifespans[key] = person.died - person.born;
  }

  return lifespans;
}

module.exports = { ages };