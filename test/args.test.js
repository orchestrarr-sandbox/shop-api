var assert = require('assert');
var parse = require('../lib/args');
var cmd = require('../lib/cmd/command05');

describe('args', function () {
  it('parses long, short, negated and positional options', function () {
    var a = parse(['--port', '8080', '--verbose', '--level=3', '--no-color', '-ab', 'x', 'pos']);
    assert.strictEqual(a.port, 8080);
    assert.strictEqual(a.verbose, true);
    assert.strictEqual(a.level, 3);
    assert.strictEqual(a.color, false);
    assert.strictEqual(a.a, true);
    assert.strictEqual(a.b, 'x');
    assert.deepStrictEqual(a._, ['pos']);
  });
  it('stops at -- and ignores __proto__', function () {
    var a = parse(['--__proto__.x=1', '--__proto__=1', '--', '--n']);
    assert.deepStrictEqual(a._, ['--n']);
    assert.strictEqual({}.x, undefined);
  });
  it('feeds the commands', function () {
    assert.deepStrictEqual(cmd(['--verbose', '--level', '2']), { name: 'command05', verbose: true, level: 2 });
  });
});
