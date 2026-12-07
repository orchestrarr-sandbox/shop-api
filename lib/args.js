// The one place that reads the command line of the server: it knows which parser is used
var minimist = require('minimist');

module.exports = function (argv) {
  return minimist(argv);
};
