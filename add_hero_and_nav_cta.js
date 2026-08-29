const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
let content = fs.readFileSync(indexFile, 'utf8');

// 1. Add to Top Navigation Header (before Download CV button)
const topNavTarget = '<a href="CV_souvik_P.pdf" download="CV_souvik_P.pdf" target="_blank" class="header-cv-btn">';
const topNavReplacement = `<a href="https://souvik-ai-production.up.railway.app/" target="_blank" rel="noopener noreferrer" class="header-cv-btn" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-color: rgba(139, 92, 246, 0.5); color: #ffffff !important; font-weight: 700;">
          🤖 Chat with Souvik AI
        </a>
        <a href="CV_souvik_P.pdf" download="CV_souvik_P.pdf" target="_blank" class="header-cv-btn">`;

if (!content.includes('Chat with Souvik AI</span>') && !content.includes('Chat with Souvik AI\n')) {
  // Replace top nav
  if (content.includes(topNavTarget) && !content.includes('class="header-cv-btn" style="background: linear-gradient')) {
    content = content.replace(topNavTarget, topNavReplacement);
    console.log('Added Chat with Souvik AI to Top Navigation Header');
  }
}

// 2. Add to Hero Section Action Bar (between View Case Studies and Download Resume)
const heroActionsTarget = `<div class="hero-actions animate-fade-up delay-4">
          <a href="#case-studies" class="btn btn-primary" style="padding: 0.85rem 1.75rem; font-size: 1rem; font-weight: 700;">
            View Case Studies &rarr;
          </a>`;

const heroActionsReplacement = `<div class="hero-actions animate-fade-up delay-4">
          <a href="https://souvik-ai-production.up.railway.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-color: #8b5cf6; padding: 0.85rem 1.65rem; font-size: 1rem; font-weight: 700; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);">
            🤖 Chat with Souvik AI
          </a>
          <a href="#case-studies" class="btn btn-outline" style="padding: 0.85rem 1.5rem; font-size: 1rem; font-weight: 600;">
            View Case Studies &rarr;
          </a>`;

if (content.includes(heroActionsTarget) && !content.includes('🤖 Chat with Souvik AI')) {
  content = content.replace(heroActionsTarget, heroActionsReplacement);
  console.log('Added Chat with Souvik AI to Hero Action Bar');
}

fs.writeFileSync(indexFile, content, 'utf8');
console.log('Updated index.html successfully!');
