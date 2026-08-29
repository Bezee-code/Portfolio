const fs = require('fs');
const path = require('path');

const dir = __dirname;
const pkgPath = path.join(dir, 'package.json');

if (fs.existsSync(pkgPath)) {
  console.log('Found package.json:', fs.readFileSync(pkgPath, 'utf8'));
} else {
  console.log('No package.json found. Pure static HTML/CSS/JS project.');
}
