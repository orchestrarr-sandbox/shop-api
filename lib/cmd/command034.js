// Command 034 of the admin tool: reads its own options from the command line
var parseArgs = require('../args');

module.exports = function (argv) {
  var args = parseArgs(argv);
  return { name: 'command034', verbose: !!args.verbose, level: Number(args.level || 34) };
};
