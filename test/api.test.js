var request = require('supertest');
var assert = require('assert');
var app = require('../server');

describe('api', function () {
  it('answers on /health', function (done) {
    request(app).get('/health').expect(200).end(function (err, res) {
      if (err) return done(err);
      assert.strictEqual(res.body.status, 'ok');
      done();
    });
  });

  it('lists the items in stock, cheapest first', function (done) {
    request(app).get('/items').expect(200).end(function (err, res) {
      if (err) return done(err);
      assert.deepStrictEqual(res.body.map(function (i) { return i.name; }), ['rope', 'anchor', 'compass']);
      done();
    });
  });

  it('filters by maxPrice', function (done) {
    request(app).get('/items?maxPrice=40').expect(200).end(function (err, res) {
      if (err) return done(err);
      assert.strictEqual(res.body.length, 2);
      done();
    });
  });

  it('answers 404 on an unknown route', function (done) {
    request(app).get('/nothing/here').expect(404, done);
  });
});

describe('command line parser', function () {
  var parseArgs = require('../lib/args');
  var assert = require('assert');
  it('reads values, flags and negations', function () {
    assert.strictEqual(parseArgs(['--port', '8080']).port, 8080);
    assert.strictEqual(parseArgs(['--port=9090']).port, 9090);
    assert.strictEqual(parseArgs(['--verbose', '--level', '3']).verbose, true);
    assert.strictEqual(parseArgs(['--verbose', '--level', '3']).level, 3);
    assert.strictEqual(parseArgs(['--no-verbose']).verbose, false);
    assert.strictEqual(parseArgs([]).port, undefined);
  });
  it('ignores prototype keys and stops at --', function () {
    parseArgs(['--__proto__.x=1', '--__proto__=1']);
    assert.strictEqual({}.x, undefined);
    assert.strictEqual(parseArgs(['--', '--port=1']).port, undefined);
  });
  it('is used by the admin commands', function () {
    var r = require('../lib/cmd/command007')(['--verbose', '--level=4']);
    assert.deepStrictEqual(r, { name: 'command007', verbose: true, level: 4 });
  });
});
