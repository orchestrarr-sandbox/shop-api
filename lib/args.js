// Minimal command-line parser, replacing minimist (abandoned).
// Same behaviour for the forms used here: --key=value, --key value, --flag,
// --no-flag, -abc, -k value, "--" and positional arguments in "_".
// Numeric-looking values become numbers. No dependency, works on old node.
function isNumber(s) {
  return /^0x[0-9a-f]+$/i.test(s) || /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(s);
}

function coerce(v) {
  return typeof v === 'string' && isNumber(v) ? Number(v) : v;
}

function parse(argv) {
  argv = argv || [];
  var out = { _: [] };

  function set(key, value) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
    if (Object.prototype.hasOwnProperty.call(out, key)) {
      out[key] = [].concat(out[key], value);
    } else {
      out[key] = value;
    }
  }

  function nextIsValue(i) {
    return i + 1 < argv.length && !/^-/.test(String(argv[i + 1]));
  }

  for (var i = 0; i < argv.length; i++) {
    var arg = String(argv[i]);
    var m;
    if (arg === '--') {
      for (var j = i + 1; j < argv.length; j++) out._.push(coerce(String(argv[j])));
      break;
    } else if ((m = /^--([^=]+)=([\s\S]*)$/.exec(arg))) {
      set(m[1], coerce(m[2]));
    } else if ((m = /^--no-(.+)$/.exec(arg))) {
      set(m[1], false);
    } else if ((m = /^--(.+)$/.exec(arg))) {
      if (nextIsValue(i)) {
        set(m[1], coerce(String(argv[++i])));
      } else {
        set(m[1], true);
      }
    } else if (/^-[^-]+/.test(arg)) {
      var letters = arg.slice(1).split('');
      for (var k = 0; k < letters.length; k++) {
        if (k === letters.length - 1) {
          if (nextIsValue(i)) set(letters[k], coerce(String(argv[++i])));
          else set(letters[k], true);
        } else {
          set(letters[k], true);
        }
      }
    } else {
      out._.push(coerce(arg));
    }
  }
  return out;
}

module.exports = parse;
