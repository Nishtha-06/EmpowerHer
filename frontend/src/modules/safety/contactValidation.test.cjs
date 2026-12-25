const assert = require('node:assert/strict');
const test = require('node:test');
const { isValidPhoneNumber } = require('./contactValidation.cjs');

test('accepts a formatted international phone number', () => {
  assert.equal(isValidPhoneNumber('+1 (415) 555-0132'), true);
});

test('accepts phone numbers with 7 through 15 digits', () => {
  assert.equal(isValidPhoneNumber('123-4567'), true);
  assert.equal(isValidPhoneNumber('+123456789012345'), true);
});

test('rejects numbers outside the supported digit range', () => {
  assert.equal(isValidPhoneNumber('123456'), false);
  assert.equal(isValidPhoneNumber('1234567890123456'), false);
});

test('rejects alphabetic characters and non-string values', () => {
  assert.equal(isValidPhoneNumber('call 1234567'), false);
  assert.equal(isValidPhoneNumber(null), false);
});
