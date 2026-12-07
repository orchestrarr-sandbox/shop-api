var assert = require('assert');
var parse = require('../lib/args');

describe('args', function () {
  it('parses --key=value, --key value, flags and numbers', function () {
    var a = parse(['--port=8080', '--name', 'x', '--v', '-ab', 'pos']);
    assert.strictEqual(a.port, 8080);
    assert.strictEqual(a.name, 'x');
    assert.strictEqual(a.v, true);
    assert.strictEqual(a.a, true);
    assert.strictEqual(a.b, 'pos');
  });
  it('ignores prototype-polluting keys', function () {
    parse(['--__proto__.x=1', '--__proto__=1']);
    assert.strictEqual({}.x, undefined);
  });
});
