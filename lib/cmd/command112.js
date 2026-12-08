// Command 112 of the admin tool: reads its own options from the command line
var parseArgs = require('../args');

module.exports = function (argv) {
  var args = parseArgs(argv);
  return { name: 'command112', verbose: !!args.verbose, level: Number(args.level || 112) };
};
