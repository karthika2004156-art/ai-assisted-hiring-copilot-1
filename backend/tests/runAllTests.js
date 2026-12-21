const { execSync } = require('child_process');
const path = require('path');

const tests = [
  'auth.test.js',
  'vacancy.test.js',
  'application.test.js',
  'screening.test.js',
  'securityAndAI.test.js'
];

for (const file of tests) {
  const full = path.join(__dirname, file);
  console.log(`Running ${file}...`);
  execSync(`node "${full}"`, { stdio: 'inherit' });
}

console.log('\nAll backend unit and security tests passed!');
