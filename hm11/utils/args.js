function parseArgs(argv) {
  return argv.slice(2).reduce((acc, item) => {
    if (!item.startsWith('--')) {
      return acc;
    }

    const equalIndex = item.indexOf('=');

    if (equalIndex === -1) {
      const key = item.slice(2);
      acc[key] = true;
      return acc;
    }

    const key = item.slice(2, equalIndex);
    const value = item.slice(equalIndex + 1);

    acc[key] = value;
    return acc;
  }, {});
}

module.exports = { parseArgs };