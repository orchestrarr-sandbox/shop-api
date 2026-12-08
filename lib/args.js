// The one place that reads a command line (server.js and the admin commands).
// util.parseArgs does not exist on node 14 (the runtime of the Dockerfile), so the few forms we use are read by hand:
//   --key value, --key=value, --flag (true), --no-flag (false). Numeric values become numbers. Stops at '--'.
function convert(value) {
  return value !== '' && !isNaN(Number(value)) ? Number(value) : value;
}

module.exports = function (argv) {
  var args = {};
  var set = function (key, value) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
    args[key] = value;
  };
  for (var i = 0; i < argv.length; i++) {
    var arg = String(argv[i]);
    if (arg === '--') break;
    if (arg.indexOf('--') !== 0) continue;
    var eq = arg.indexOf('=');
    if (eq > 0) {
      set(arg.slice(2, eq), convert(arg.slice(eq + 1)));
    } else if (arg.indexOf('--no-') === 0 && arg.length > 5) {
      set(arg.slice(5), false);
    } else {
      var next = argv[i + 1];
      if (next !== undefined && String(next).indexOf('-') !== 0) {
        set(arg.slice(2), convert(String(next)));
        i++;
      } else {
        set(arg.slice(2), true);
      }
    }
  }
  return args;
};
