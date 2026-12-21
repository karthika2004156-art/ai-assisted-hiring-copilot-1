const assert = require('assert');
const { anonymizeText } = require('../services/ai/anonymizationService');

const out = anonymizeText('Contact John Doe at john@example.com or +94771234567', 'John Doe');
assert.ok(!out.includes('john@example.com'));
assert.ok(!out.includes('John'));
console.log('application.test.js passed!');