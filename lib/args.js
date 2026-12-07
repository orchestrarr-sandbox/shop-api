// The one place that reads the command line of the server: it knows which parser is used
var util = require('util');

module.exports = function (argv) {
  if (typeof util.parseArgs === 'function') {
    return util.parseArgs({
      args: argv,
      options: { port: { type: 'string' } },
      strict: false
    }).values;
  }
  // Node before 16.17 (the image still runs Node 14) has no util.parseArgs
  var values = {};
  for (var i = 0; i < argv.length; i++) {
    var m = /^--port(?:=(.*))?$/.exec(argv[i]);
    if (m) {
      values.port = m[1] !== undefined ? m[1] : argv[++i];
    }
  }
  return values;
};
