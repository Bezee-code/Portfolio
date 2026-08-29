const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

console.log('Found HTML files:', htmlFiles);

htmlFiles.forEach(file => {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const hasStyleCss = content.includes('css/style.css');
  const hasThemeJs = content.includes('theme.js');
  console.log(`${file}: length=${content.length}, hasStyleCss=${hasStyleCss}, hasThemeJs=${hasThemeJs}`);
});
