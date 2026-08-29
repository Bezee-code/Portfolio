const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  if (content.includes('floating') || content.includes('theme-floating-pill') || content.includes('pageThemeToggleBtn')) {
    console.log(`[${file}] matches floating or theme toggle`);
    const matches = content.match(/class="[^"]*float[^"]*"/gi) || [];
    console.log(`   Classes:`, matches);
  }
});
