// Offline tests for the fixed red-flag replies (agent/safety.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const { RESPONSES, responseFor } = require('./safety');

test('every red-flag reply has a Hindi and a Marathi version, and the patient hears her language', () => {
  for (const [category, r] of Object.entries(RESPONSES)) {
    assert.ok(r.hiText, `${category} (hi)`);
    assert.ok(r.mrText, `${category} (mr)`);
  }
  assert.equal(responseFor({ category: 'fall' }, 'mr').neutralText, RESPONSES.fall.mrText);
  assert.equal(responseFor({ category: 'fall' }, 'hi').neutralText, RESPONSES.fall.hiText);
  assert.equal(responseFor({ category: 'fall' }, 'en').neutralText, RESPONSES.fall.neutralText);
  // the screen's own English text is not used for a Marathi speaker
  assert.equal(responseFor({ category: 'fall', neutralText: 'Help is coming.' }, 'mr').neutralText, RESPONSES.fall.mrText);
  assert.equal(responseFor({ category: 'fall', neutralText: 'Help is coming.' }, 'en').neutralText, 'Help is coming.');
});
