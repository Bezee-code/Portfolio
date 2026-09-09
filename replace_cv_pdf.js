const fs = require('fs');
const path = require('path');

const projectDir = __dirname;
const newPdfPath = 'C:\\Users\\Souvik Ghosh\\.gemini\\antigravity\\brain\\a2846572-1544-44bb-be1f-11b8afe44eed\\.user_uploaded\\media_1788849491318.pdf';

if (!fs.existsSync(newPdfPath)) {
  console.error('Source PDF not found at:', newPdfPath);
  process.exit(1);
}

// Destination paths in portfolio project directory
const destPaths = [
  path.join(projectDir, 'CV_souvik_P.pdf'),
  path.join(projectDir, 'CV_souvik_P.pdf'),
  path.join(projectDir, 'CV_souvik_P1.pdf')
];

// Copy the new PDF to all standard destination filenames
destPaths.forEach(dest => {
  fs.copyFileSync(newPdfPath, dest);
  console.log(`Successfully replaced PDF file at: ${dest}`);
});

// Update any references across all HTML and JS files
const files = fs.readdirSync(projectDir);
files.forEach(file => {
  if (file.endsWith('.html') || file.endsWith('.js') || file.endsWith('.css')) {
    const filePath = path.join(projectDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;

    if (content.includes('CV_souvik_P.pdf')) {
      content = content.replaceAll('CV_souvik_P.pdf', 'CV_souvik_P.pdf');
      updated = true;
    }

    if (updated) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated CV link references in: ${file}`);
    }
  }
});

console.log('All CV replacements completed successfully!');
