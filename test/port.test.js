var assert = require('assert');
var parsePort = require('../lib/port');

describe('parsePort', function () {
  it('reads --port=N', function () {
    assert.strictEqual(parsePort(['--port=4000']), '4000');
  });
  it('reads --port N', function () {
    assert.strictEqual(parsePort(['--port', '4001']), '4001');
  });
  it('returns undefined when absent', function () {
    assert.strictEqual(parsePort(['--other']), undefined);
  });
});
