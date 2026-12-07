// The one place that reads the command line of the server: it knows which parser is used
var util = require('util');

module.exports = function (argv) {
  return util.parseArgs({
    args: argv,
    options: { port: { type: 'string' } },
    strict: false,
    allowPositionals: true
  }).values;
};
