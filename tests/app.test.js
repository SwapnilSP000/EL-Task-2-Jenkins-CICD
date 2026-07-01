const test = require('node:test');
const assert = require('node:assert/strict');
const { createMessage } = require('../app');

test('createMessage returns expected text', () => {
  assert.equal(createMessage(), 'Hello from Jenkins CI/CD pipeline!');
});
