// The one place that reads the command line of the server.
// util.parseArgs does not exist on node 14 (the runtime of the Dockerfile), so --port is read by hand.
module.exports = function (argv) {
  var args = {};
  for (var i = 0; i < argv.length; i++) {
    var value;
    if (argv[i] === '--') break;
    if (argv[i] === '--port') value = argv[i + 1];
    else if (argv[i].indexOf('--port=') === 0) value = argv[i].slice(7);
    if (value !== undefined) {
      args.port = value !== '' && !isNaN(Number(value)) ? Number(value) : value;
      break;
    }
  }
  return args;
};
