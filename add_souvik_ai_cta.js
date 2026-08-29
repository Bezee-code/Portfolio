const fs = require('fs');
const path = require('path');

const dir = __dirname;
const styleCssPath = path.join(dir, 'css', 'style.css');

const ctaCss = `
/* ==========================================================================
   FLOATING CTA: CHAT WITH SOUVIK AI
   ========================================================================== */
.souvik-ai-cta {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  border-radius: 9999px;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.92));
  border: 1px solid rgba(99, 102, 241, 0.45);
  color: #ffffff !important;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none !important;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 
    0 10px 25px -5px rgba(0, 0, 0, 0.4),
    0 4px 12px -2px rgba(99, 102, 241, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.25s ease,
              box-shadow 0.25s ease,
              background 0.25s ease;
  animation: souvikAiCtaEntrance 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
  cursor: pointer;
}

:root[data-theme="light"] .souvik-ai-cta,
html[data-theme="light"] .souvik-ai-cta {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(241, 245, 249, 0.95));
  border: 1px solid rgba(79, 70, 229, 0.35);
  color: #0f172a !important;
  box-shadow: 
    0 10px 25px -5px rgba(15, 23, 42, 0.12),
    0 4px 12px -2px rgba(79, 70, 229, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.souvik-ai-cta:hover {
  transform: translateY(-3px) scale(1.02);
  border-color: rgba(99, 102, 241, 0.8);
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #ffffff !important;
  box-shadow: 
    0 14px 35px -5px rgba(99, 102, 241, 0.45),
    0 6px 16px -2px rgba(124, 58, 237, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.souvik-ai-cta:active {
  transform: translateY(-1px) scale(0.98);
  box-shadow: 
    0 6px 20px -3px rgba(99, 102, 241, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.souvik-ai-cta:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 3px;
}

.souvik-ai-cta-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.2);
  color: #38bdf8;
  flex-shrink: 0;
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

:root[data-theme="light"] .souvik-ai-cta .souvik-ai-cta-icon-wrapper,
html[data-theme="light"] .souvik-ai-cta .souvik-ai-cta-icon-wrapper {
  background: rgba(79, 70, 229, 0.12);
  color: #4f46e5;
}

.souvik-ai-cta:hover .souvik-ai-cta-icon-wrapper {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
  transform: scale(1.1) rotate(5deg);
}

.souvik-ai-cta-icon {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.souvik-ai-cta-text {
  font-weight: 600;
  white-space: nowrap;
}

.souvik-ai-cta-pulse {
  position: absolute;
  top: -1px;
  right: -1px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #10b981;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  animation: souvikAiCtaPulse 2s infinite;
}

@keyframes souvikAiCtaEntrance {
  0% {
    opacity: 0;
    transform: translateY(24px) scale(0.92);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes souvikAiCtaPulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
  }
}

@media (max-width: 640px) {
  .souvik-ai-cta {
    bottom: 16px;
    right: 16px;
    padding: 8px 14px;
    font-size: 0.8rem;
    gap: 8px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  }
  
  .souvik-ai-cta-icon-wrapper {
    width: 22px;
    height: 22px;
  }
  
  .souvik-ai-cta-icon {
    width: 13px;
    height: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .souvik-ai-cta {
    animation: none !important;
    transition: none !important;
  }
  .souvik-ai-cta-pulse {
    animation: none !important;
  }
}
`;

// 1. Append to css/style.css
let styleCssContent = fs.readFileSync(styleCssPath, 'utf8');
if (!styleCssContent.includes('.souvik-ai-cta')) {
  styleCssContent += '\n' + ctaCss;
  fs.writeFileSync(styleCssPath, styleCssContent, 'utf8');
  console.log('Appended .souvik-ai-cta CSS to css/style.css');
}

// 2. HTML CTA snippet
const ctaHtmlSnippet = `
  <!-- Floating CTA: Chat with Souvik AI -->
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

// Embedded style block for HTML pages without css/style.css
const embeddedStyleBlock = `<style>\n${ctaCss}\n</style>`;

// 3. Process all active HTML files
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

activeHtmlFiles.forEach(fileName => {
  const filePath = path.join(dir, fileName);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');

  // Check if CTA already injected
  if (content.includes('class="souvik-ai-cta"')) {
    console.log(`${fileName} already has CTA button`);
    return;
  }

  // Inject embedded style if page doesn't import css/style.css
  if (!content.includes('css/style.css') && !content.includes('.souvik-ai-cta')) {
    content = content.replace('</head>', `${embeddedStyleBlock}\n</head>`);
  }

  // Inject CTA HTML snippet right before </body>
  content = content.replace('</body>', `${ctaHtmlSnippet}\n</body>`);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully injected Chat with Souvik AI CTA into ${fileName}`);
});

console.log('Finished floating CTA implementation across all pages!');
