const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '..', 'app.js');
const testPath = path.join(__dirname, '..', 'tests', 'app.test.js');

const appCode = fs.readFileSync(appPath, 'utf8');
const testCode = fs.readFileSync(testPath, 'utf8');

if (!appCode.includes('http.createServer')) {
  throw new Error('app.js should create an HTTP server');
}

if (!testCode.includes('node:test')) {
  throw new Error('tests/app.test.js should use node:test');
}

console.log('Lint checks passed');
