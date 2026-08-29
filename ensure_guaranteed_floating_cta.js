const fs = require('fs');
const path = require('path');

const dir = __dirname;
const styleCssFile = path.join(dir, 'css', 'style.css');
const appJsFile = path.join(dir, 'js', 'app.js');

const guaranteedCss = `
/* ==========================================================================
   MAXIMUM PRIORITY FLOATING STICKY CTA: CHAT WITH SOUVIK AI
   ========================================================================== */
.souvik-ai-cta {
  position: fixed !important;
  bottom: 32px !important;
  right: 32px !important;
  z-index: 2147483647 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 10px !important;
  padding: 12px 24px !important;
  border-radius: 9999px !important;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%) !important;
  border: 2px solid rgba(255, 255, 255, 0.4) !important;
  color: #ffffff !important;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
  font-size: 0.95rem !important;
  font-weight: 700 !important;
  letter-spacing: -0.01em !important;
  text-decoration: none !important;
  box-shadow: 
    0 12px 35px rgba(99, 102, 241, 0.6),
    0 4px 18px rgba(219, 39, 119, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.5) !important;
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
  transform: translateY(-4px) scale(1.05) translateZ(0) !important;
  filter: brightness(1.12) !important;
  box-shadow: 
    0 18px 45px rgba(99, 102, 241, 0.75),
    0 6px 24px rgba(219, 39, 119, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.7) !important;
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
  background: rgba(255, 255, 255, 0.25) !important;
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
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25) !important;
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
    bottom: 20px !important;
    right: 20px !important;
    padding: 10px 18px !important;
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

// 1. Update css/style.css
let styleCssContent = fs.readFileSync(styleCssFile, 'utf8');
const ctaCommentIndex = styleCssContent.indexOf('/* ==========================================================================\n   FLOATING CTA: CHAT WITH SOUVIK AI');
const ctaCommentIndex2 = styleCssContent.indexOf('/* ==========================================================================\n   ULTRA-VISIBLE FLOATING STICKY CTA');
const ctaCommentIndex3 = styleCssContent.indexOf('/* ==========================================================================\n   MAXIMUM PRIORITY FLOATING STICKY CTA');

let sliceIndex = -1;
if (ctaCommentIndex !== -1) sliceIndex = ctaCommentIndex;
else if (ctaCommentIndex2 !== -1) sliceIndex = ctaCommentIndex2;
else if (ctaCommentIndex3 !== -1) sliceIndex = ctaCommentIndex3;

if (sliceIndex !== -1) {
  styleCssContent = styleCssContent.substring(0, sliceIndex) + guaranteedCss;
} else {
  styleCssContent += '\n' + guaranteedCss;
}
fs.writeFileSync(styleCssFile, styleCssContent, 'utf8');
console.log('Updated css/style.css with max z-index guaranteed floating CTA');

// 2. Add JS auto-injector to js/app.js if present
if (fs.existsSync(appJsFile)) {
  let appJsContent = fs.readFileSync(appJsFile, 'utf8');
  if (!appJsContent.includes('initSouvikAiFloatingCta')) {
    const jsSnippet = `
/* Auto-Inject Floating CTA Button */
(function initSouvikAiFloatingCta() {
  function createCta() {
    if (document.querySelector('.souvik-ai-cta')) return;
    const cta = document.createElement('a');
    cta.href = 'https://souvik-ai-production.up.railway.app/';
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.className = 'souvik-ai-cta';
    cta.setAttribute('aria-label', 'Chat with Souvik AI (opens in a new tab)');
    cta.innerHTML = \`
      <span class="souvik-ai-cta-icon-wrapper">
        <svg class="souvik-ai-cta-icon" viewBox="0 0 24 24">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M12 7l1.2 2.8L16 11l-2.8 1.2L12 15l-1.2-2.8L8 11l2.8-1.2L12 7z" fill="currentColor" stroke="none"></path>
        </svg>
        <span class="souvik-ai-cta-pulse"></span>
      </span>
      <span class="souvik-ai-cta-text">Chat with Souvik AI</span>
    \`;
    document.body.appendChild(cta);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCta);
  } else {
    createCta();
  }
})();
`;
    appJsContent += '\n' + jsSnippet;
    fs.writeFileSync(appJsFile, appJsContent, 'utf8');
    console.log('Appended JS auto-injector to js/app.js');
  }
}

// 3. Update all HTML files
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

  // Replace or inject style
  if (html.includes('FLOATING')) {
    html = html.replace(/<style>\s*\/\* ==========================================================================\s*.*FLOATING[\s\S]*?<\/style>/gi, `<style>\n${guaranteedCss}\n</style>`);
  } else {
    html = html.replace('</head>', `<style>\n${guaranteedCss}\n</style>\n</head>`);
  }

  // Ensure element is present
  if (!html.includes('class="souvik-ai-cta"')) {
    html = html.replace('</body>', `${ctaSnippet}\n</body>`);
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Guaranteed floating CTA in ${file}`);
});

console.log('All files updated with 100% guaranteed floating CTA!');
