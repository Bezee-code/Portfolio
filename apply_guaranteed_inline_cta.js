const fs = require('fs');
const path = require('path');

const dir = __dirname;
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

const pureCtaHtml = `
<!-- Guaranteed Floating CTA: Chat with Souvik AI -->
<a href="https://souvik-ai-production.up.railway.app/" 
   target="_blank" 
   rel="noopener noreferrer" 
   class="souvik-ai-cta"
   id="souvikAiCtaBtn"
   aria-label="Chat with Souvik AI"
   style="position: fixed !important; bottom: 32px !important; right: 32px !important; z-index: 2147483647 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 10px !important; padding: 14px 24px !important; border-radius: 9999px !important; background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%) !important; color: #ffffff !important; font-family: 'Inter', system-ui, -apple-system, sans-serif !important; font-size: 0.95rem !important; font-weight: 700 !important; text-decoration: none !important; box-shadow: 0 10px 30px rgba(79, 70, 229, 0.6), 0 0 20px rgba(219, 39, 119, 0.4) !important; border: 2px solid rgba(255, 255, 255, 0.6) !important; cursor: pointer !important; opacity: 1 !important; visibility: visible !important; pointer-events: auto !important;">
  <span style="font-size: 1.2rem; line-height: 1;">🤖</span>
  <span style="font-weight: 700; color: #ffffff; text-shadow: 0 1px 2px rgba(0,0,0,0.3);">Chat with Souvik AI</span>
</a>
`;

activeHtmlFiles.forEach(file => {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) return;

  let html = fs.readFileSync(filePath, 'utf8');

  // Remove old instances of souvik-ai-cta
  html = html.replace(/<!-- Floating CTA[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<!-- Persistent Floating Sticky CTA[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<!-- Guaranteed Floating CTA[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<a [^>]*class="souvik-ai-cta"[\s\S]*?<\/a>/gi, '');

  // Inject pureCtaHtml right after <body> tag
  if (html.includes('<body')) {
    html = html.replace(/<body[^>]*>/i, (match) => `${match}\n${pureCtaHtml}`);
  } else {
    html = pureCtaHtml + html;
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Successfully injected guaranteed inline CTA into ${file}`);
});

console.log('Finished updating inline CTA across all HTML files!');
