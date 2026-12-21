require('dotenv').config();
const assert = require('assert');
const generateToken = require('../utils/generateToken');

const token = generateToken({ _id: '123', role: 'HR', name: 'Test HR', email: 'hr@test.com' });
assert.strictEqual(typeof token, 'string');
console.log('auth.test.js passed!');