const fs = require('fs');
const path = require('path');

const dir = __dirname;
const indexFile = path.join(dir, 'index.html');
const styleCssFile = path.join(dir, 'css', 'style.css');

// 1. Remove Top Header Bar button from index.html
let indexContent = fs.readFileSync(indexFile, 'utf8');

const topNavBtn = `<a href="https://souvik-ai-production.up.railway.app/" target="_blank" rel="noopener noreferrer" class="header-cv-btn" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-color: rgba(139, 92, 246, 0.5); color: #ffffff !important; font-weight: 700; text-decoration: none;">
          🤖 Chat with Souvik AI
        </a>`;

indexContent = indexContent.replace(topNavBtn, '');

// Restore Hero Actions in index.html
const heroActionsWithAi = `<div class="hero-actions animate-fade-up delay-4">
          <a href="https://souvik-ai-production.up.railway.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-color: #8b5cf6; padding: 0.85rem 1.65rem; font-size: 1rem; font-weight: 700; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);">
            🤖 Chat with Souvik AI
          </a>
          <a href="#case-studies" class="btn btn-outline" style="padding: 0.85rem 1.5rem; font-size: 1rem; font-weight: 600;">
            View Case Studies &rarr;
          </a>`;

const heroActionsClean = `<div class="hero-actions animate-fade-up delay-4">
          <a href="#case-studies" class="btn btn-primary" style="padding: 0.85rem 1.75rem; font-size: 1rem; font-weight: 700;">
            View Case Studies &rarr;
          </a>`;

indexContent = indexContent.replace(heroActionsWithAi, heroActionsClean);

fs.writeFileSync(indexFile, indexContent, 'utf8');
console.log('Removed top bar and hero section buttons from index.html');

// 2. Define Ultra-Visible Sticky Floating CSS
const perfectFloatingCss = `
/* ==========================================================================
   ULTRA-VISIBLE FLOATING STICKY CTA: CHAT WITH SOUVIK AI
   ========================================================================== */
.souvik-ai-cta {
  position: fixed !important;
  bottom: 28px !important;
  right: 28px !important;
  z-index: 999999 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 10px !important;
  padding: 12px 22px !important;
  border-radius: 9999px !important;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%) !important;
  border: 2px solid rgba(255, 255, 255, 0.35) !important;
  color: #ffffff !important;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
  font-size: 0.925rem !important;
  font-weight: 700 !important;
  letter-spacing: -0.01em !important;
  text-decoration: none !important;
  box-shadow: 
    0 10px 30px rgba(99, 102, 241, 0.5),
    0 4px 15px rgba(219, 39, 119, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.4) !important;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s ease,
              filter 0.25s ease !important;
  cursor: pointer !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
  transform: translateZ(0) !important;
}

.souvik-ai-cta:hover {
  transform: translateY(-4px) scale(1.04) translateZ(0) !important;
  filter: brightness(1.1) !important;
  box-shadow: 
    0 16px 40px rgba(99, 102, 241, 0.65),
    0 6px 20px rgba(219, 39, 119, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.6) !important;
  color: #ffffff !important;
}

.souvik-ai-cta:active {
  transform: translateY(-1px) scale(0.98) translateZ(0) !important;
}

.souvik-ai-cta:focus-visible {
  outline: 3px solid #38bdf8 !important;
  outline-offset: 4px !important;
}

.souvik-ai-cta-icon-wrapper {
  position: relative !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 26px !important;
  height: 26px !important;
  border-radius: 50% !important;
  background: rgba(255, 255, 255, 0.22) !important;
  color: #ffffff !important;
  flex-shrink: 0 !important;
}

.souvik-ai-cta-icon {
  width: 16px !important;
  height: 16px !important;
  fill: none !important;
  stroke: currentColor !important;
  stroke-width: 2.2 !important;
  stroke-linecap: round !important;
  stroke-linejoin: round !important;
}

.souvik-ai-cta-text {
  font-weight: 700 !important;
  white-space: nowrap !important;
  color: #ffffff !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2) !important;
}

.souvik-ai-cta-pulse {
  position: absolute !important;
  top: -1px !important;
  right: -1px !important;
  width: 8px !important;
  height: 8px !important;
  border-radius: 50% !important;
  background-color: #10b981 !important;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.8) !important;
  animation: souvikAiCtaPulse 2s infinite !important;
}

@keyframes souvikAiCtaPulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.8);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 7px rgba(16, 185, 129, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
  }
}

@media (max-width: 640px) {
  .souvik-ai-cta {
    bottom: 18px !important;
    right: 18px !important;
    padding: 10px 16px !important;
    font-size: 0.85rem !important;
    gap: 8px !important;
  }
  .souvik-ai-cta-icon-wrapper {
    width: 22px !important;
    height: 22px !important;
  }
  .souvik-ai-cta-icon {
    width: 14px !important;
    height: 14px !important;
  }
}
`;

// Replace CSS in css/style.css
let styleCssContent = fs.readFileSync(styleCssFile, 'utf8');
const ctaCommentIndex = styleCssContent.indexOf('/* ==========================================================================\n   FLOATING CTA: CHAT WITH SOUVIK AI');
if (ctaCommentIndex !== -1) {
  styleCssContent = styleCssContent.substring(0, ctaCommentIndex) + perfectFloatingCss;
} else {
  styleCssContent += '\n' + perfectFloatingCss;
}
fs.writeFileSync(styleCssFile, styleCssContent, 'utf8');
console.log('Updated css/style.css with ultra-visible floating CTA styling');

// Update all HTML files to ensure embedded style block is also updated
const activeHtmlFiles = [
  'index.html',
  'orient.html',
  'hospital.html',
  'firefly.html',
  'snapmint.html',
  'hostassist.html',
  'upstox.html',
  'hospital_onboarding_portfolio_prototype.html',
  'hostassist_ai_prototype.html',
  'upstox_mtf_smart_nudge_prototype.html'
];

const ctaSnippet = `
  <!-- Persistent Floating Sticky CTA: Chat with Souvik AI -->
  <a href="https://souvik-ai-production.up.railway.app/" 
     target="_blank" 
     rel="noopener noreferrer" 
     class="souvik-ai-cta"
     aria-label="Chat with Souvik AI (opens in a new tab)">
    <span class="souvik-ai-cta-icon-wrapper">
      <svg class="souvik-ai-cta-icon" viewBox="0 0 24 24">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        <path d="M12 7l1.2 2.8L16 11l-2.8 1.2L12 15l-1.2-2.8L8 11l2.8-1.2L12 7z" fill="currentColor" stroke="none"></path>
      </svg>
      <span class="souvik-ai-cta-pulse"></span>
    </span>
    <span class="souvik-ai-cta-text">Chat with Souvik AI</span>
  </a>
`;

activeHtmlFiles.forEach(file => {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) return;

  let html = fs.readFileSync(filePath, 'utf8');

  // Replace embedded style if present
  if (html.includes('FLOATING CTA: CHAT WITH SOUVIK AI')) {
    html = html.replace(/<style>\s*\/\* ==========================================================================\s*FLOATING CTA[\s\S]*?<\/style>/gi, `<style>\n${perfectFloatingCss}\n</style>`);
  } else {
    html = html.replace('</head>', `<style>\n${perfectFloatingCss}\n</style>\n</head>`);
  }

  // Ensure snippet is present right before </body>
  if (!html.includes('class="souvik-ai-cta"')) {
    html = html.replace('</body>', `${ctaSnippet}\n</body>`);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated ${file} with ultra-visible floating CTA`);
});

console.log('Successfully updated floating CTA across all portfolio files!');
