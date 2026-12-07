var assert = require('assert');
var parseArgs = require('../lib/args');

describe('args', function () {
  it('reads --port', function () {
    assert.strictEqual(parseArgs(['--port', '4000']).port, '4000');
    assert.strictEqual(parseArgs(['--port=5000']).port, '5000');
  });
  it('gives no port by default and tolerates unknown arguments', function () {
    assert.strictEqual(parseArgs([]).port, undefined);
    assert.strictEqual(parseArgs(['x', '--foo']).port, undefined);
  });
});
