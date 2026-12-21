const assert = require('assert');
const Vacancy = require('../models/Vacancy');

const v = new Vacancy({ title: 'Software Engineer', department: 'IT', responsibilities: 'Build APIs' });
assert.strictEqual(v.status, 'Pending');
console.log('vacancy.test.js passed!');