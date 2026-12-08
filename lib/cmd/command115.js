// Command 115 of the admin tool: reads its own options from the command line
var minimist = require('minimist');

module.exports = function (argv) {
  var args = minimist(argv);
  return { name: 'command115', verbose: !!args.verbose, level: Number(args.level || 115) };
};
