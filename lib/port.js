// Reads --port=N or --port N from the argument list. This is the only
// command-line option the server uses, so it replaces the minimist dependency.
module.exports = function parsePort(argv) {
  for (var i = 0; i < argv.length; i++) {
    var arg = argv[i];
    if (arg === '--port') {
      return argv[i + 1];
    }
    if (arg.indexOf('--port=') === 0) {
      return arg.slice('--port='.length);
    }
  }
  return undefined;
};
