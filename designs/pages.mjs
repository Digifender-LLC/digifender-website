import {readFileSync} from 'node:fs';
const sourceLogo=readFileSync(new URL('../public/brand/digifender-symbol-glacier.svg',import.meta.url),'utf8');
const icon=(name='arrow')=>({arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M12 5l7 7-7 7"/></svg>',diagonal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>',down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16m-7-7 7 7 7-7"/></svg>',code:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m11 8-8 8 8 8m10-16 8 8-8 8M19 3l-6 26"/></svg>',cloud:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="4" width="26" height="9" rx="2"/><rect x="3" y="19" width="26" height="9" rx="2"/><path d="M8 8h1m5 0h10M8 23h1m5 0h10M16 13v6"/></svg>',connect:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="9" height="9" rx="2"/><rect x="21" y="21" width="9" height="9" rx="2"/><path d="M11 6h9a6 6 0 0 1 6 6v9M21 26h-9a6 6 0 0 1-6-6v-9"/></svg>'}[name]);
const logo='<img class="brand-lockup" src="/brand/digifender-horizontal-glacier.svg" width="216" height="64" alt="Digifender">';
const mark=(id)=>sourceLogo.replace(/<\?xml[^>]*\?>/,'').replace(/<title>[\s\S]*?<\/title>/,'').replace('<svg ','<svg class="identity-mark" aria-hidden="true" focusable="false" ').replaceAll('id="glacier"',`id="${id}"`).replaceAll('url(#glacier)',`url(#${id})`).replace(/<linearGradient id="signature"[\s\S]*?<\/linearGradient>/,'').replaceAll('<path data-ridge=','<path class="ridge" pathLength="100" data-ridge=');
const mail=(subject)=>`mailto:hello@digifender.com?subject=${encodeURIComponent(subject)}`;
export const button=(text,href)=>`<a class="button" href="${href}"><span>${text}</span>${icon()}</a>`;

function navigation(hosting) {
  const root = hosting ? '/' : '';
  return `<a href="${root}#capabilities">Services</a>
    <a href="${root}#products">Products</a>
    <a href="/managed-hosting"${hosting ? ' aria-current="page"' : ''}>Managed hosting</a>
    <a href="/legal">Legal hub</a>
    <a class="nav-contact" href="#contact">Contact ${icon('diagonal')}</a>`;
}

export const header = (hosting = false) => `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="masthead">
    <div class="header-inner">
      <a class="brand" href="/" aria-label="Digifender home">${logo}</a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" hidden>
        <span>Menu</span><i aria-hidden="true"></i>
      </button>
      <nav id="main-nav" aria-label="Main">${navigation(hosting)}</nav>
    </div>
    <div class="reading-progress" aria-hidden="true"></div>
  </header>`;

export const footer = (hosting = false) => `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-main">
        <div><a class="brand" href="/" aria-label="Digifender home">${logo}</a></div>
        <div class="footer-column">
          <h2>Company</h2>
          <a href="/#about">About Digifender</a>
          <a href="/#capabilities">Services</a>
          <a href="/#products">Products</a>
          <a href="/managed-hosting">Managed hosting</a>
        </div>
        <div class="footer-column">
          <h2>Legal</h2>
          <a href="/legal">Legal hub</a>
          <a href="/legal/terms">Draft website terms</a>
          <a href="/legal/privacy">Website privacy</a>
          <a href="/legal/copyright">Copyright &amp; contact</a>
        </div>
        <div class="footer-column footer-contact">
          <h2>Digifender LLC</h2>
          <a href="mailto:hello@digifender.com">hello@digifender.com</a>
          <a href="tel:+18336339838">(833) 633-9838</a>
          <address>9169 W State St #884<br>Garden City, ID 83714<br>United States</address>
        </div>
      </div>
      <div class="footer-base">
        <span>© ${new Date().getFullYear()} Digifender</span>
        <span>Built with <span role="img" aria-label="love">♥</span></span>
        ${hosting ? '' : `<button class="motion-toggle" aria-pressed="false" hidden>
          <span class="motion-indicator" aria-hidden="true"></span><span data-motion-label>Pause motion</span>
        </button>`}
        <a href="#home">Back to top ${icon('down')}</a>
      </div>
    </div>
  </footer>`;

const products = [
  {
    slug: 'whumpo', name: 'Whumpo', category: 'AI website builder',
    desc: 'Describe a website or small app in your own words. Whumpo creates a draft you can review and change.',
    note: 'In development · Invitation-only preview',
    url: 'https://whumpo.com', cta: 'Visit Whumpo',
  },
  {
    slug: 'chapelcloud', name: 'ChapelCloud', category: 'Church software',
    desc: 'ChapelCloud connects the software your church uses and provides technical support for your team.',
    url: 'https://chapel.cloud', cta: 'Visit ChapelCloud', inquiry: true,
  },
  {
    slug: 'labthrift', name: 'LabThrift', category: 'Home lab guides',
    desc: 'Plan a home lab with hardware you already own. Follow a guide to build your first project.',
    url: 'https://labthrift.com', cta: 'Visit LabThrift',
  },
  {
    slug: 'openhost', name: 'OpenHost', category: 'App hosting',
    desc: 'OpenHost is a hosting platform for developers and small teams. We plan to offer serverless code, containers, virtual servers, domains, and an AI operator.',
    note: 'In development · Public launch pending',
    url: 'https://openhost.pro/', cta: 'View OpenHost preview', inquiry: true,
  },
];

const productArt = [
  `<div class="creation-window">
    <div class="window-bar"><i></i><i></i><i></i></div>
    <div class="window-page">
      <svg viewBox="0 0 480 260" preserveAspectRatio="xMidYMid slice">
        <rect width="480" height="260" fill="#ffcfa0"/>
        <circle cx="353" cy="100" r="54" fill="#fff3c7"/>
        <path fill="#ec9772" d="M0 144 92 110 145 126 225 96 270 119 328 99 392 115 480 80V260H0Z"/>
        <path fill="#b26665" d="M0 117 120 150 190 135 260 165 372 119 480 148V260H0Z"/>
        <path fill="#653f60" d="M0 160 103 124 213 176 260 169 307 184 480 114V260H0Z"/>
        <path fill="#342e51" d="M0 203 118 159 250 203 356 177 480 189V260H0Z"/>
        <path fill="#161e38" d="M0 185 129 218 203 216 288 233 396 196 480 158V260H0Z"/>
      </svg>
      <strong>Trail Club</strong>
    </div>
  </div><div class="creation-prompt">Build a site for our hiking club.<b>↑</b></div>`,
  `<div class="chapel-orbit orbit-a"></div><div class="chapel-orbit orbit-b"></div><div class="chapel-portal"><div><span></span></div></div><div class="connection-label label-people"><i></i>People</div><div class="connection-label label-systems"><i></i>Systems</div><div class="connection-label label-community"><i></i>Community</div>`,
  `<div class="server-stack"><div><span>01 / ROUTER</span><i></i><i></i></div><div><span>02 / SERVER</span><i></i><i></i></div><div><span>03 / STORAGE</span><i></i><i></i></div></div><div class="lab-terminal"><span>~/home-lab</span><p><b>›</b> ping server.local<i class="terminal-cursor"></i></p></div>`,
  `<div class="hosting-console"><div class="hosting-heading"><span>OPENHOST / IN DEVELOPMENT</span>${icon('cloud')}</div><div class="hosting-source"><span>PLANNED SERVICES</span><strong>App hosting</strong></div><div class="hosting-connector"></div><div class="hosting-services"><span>${icon('code')}Serverless</span><span>${icon('connect')}Containers</span><span>${icon('cloud')}Servers</span></div><div class="hosting-operator"><span>+</span><div><b>AI operator</b><small>PLAN · REVIEW · OPERATE</small></div></div></div>`
];

const showcase = () => `
  <section id="products" class="products-section section" aria-labelledby="products-title">
    <div class="container">
      <h2 id="products-title">Our products</h2>
      <div class="product-explorer" data-explorer>
        <div class="product-tabs">
          ${products.map(p => `
            <a href="#product-${p.slug}" id="tab-${p.slug}" data-product="${p.slug}">
              <span><b>${p.name}</b><small>${p.category}</small></span>
            </a>`).join('')}
        </div>
        <div class="product-stage">
          ${products.map((p, i) => `
            <article class="product-panel product-${p.slug}" id="product-${p.slug}" aria-labelledby="name-${p.slug}">
              <div class="product-copy">
                <h3 id="name-${p.slug}">${p.name}</h3>
                <p class="product-description">${p.desc}</p>
                ${p.note ? `<p class="product-status">${p.note}</p>` : ''}
                <div class="product-actions">
                  ${button(p.cta, p.url)}
                  ${p.inquiry ? `<a class="policy-link" href="${mail(p.name + ' inquiry')}">Ask about ${p.name} ${icon('diagonal')}</a>` : ''}
                  <a class="policy-link" href="/legal/${p.slug}">${p.name} draft policies ${icon()}</a>
                </div>
              </div>
              <div class="product-visual" aria-hidden="true">${productArt[i]}</div>
            </article>`).join('')}
        </div>
      </div>
      <p class="product-switch-status sr-only" role="status"></p>
    </div>
  </section>`;

const services = [
  ['code', 'Websites & apps', 'Give customers a place to request quotes, book services, or place orders.', 'Email about a project', mail('Custom software project')],
  ['cloud', 'Cloud & hosting', 'We deploy cloud apps. We host websites in Val&nbsp;Verde,&nbsp;TX.', 'View hosting options', '/managed-hosting'],
  ['connect', 'Integrations & automation', 'Send form entries to your spreadsheet or customer database automatically.', 'Email about an integration', mail('Integrations and automation project')],
];

const capabilitiesSection = () => `
  <section id="capabilities" class="capabilities-section section" aria-labelledby="capabilities-title">
    <div class="container">
      <h2 id="capabilities-title" class="eyebrow">Services</h2>
      <div class="capability-list">
        ${services.map(([symbol, name, desc, action, url]) => `
          <article class="capability">
            <span class="capability-icon">${icon(symbol)}</span>
            <h3>${name}</h3>
            <p>${desc}</p>
            <a class="text-link" href="${url}">${action} ${icon(url.startsWith('mailto:') ? 'diagonal' : 'arrow')}</a>
          </article>`).join('')}
      </div>
    </div>
  </section>`;

const about = () => `
  <section id="about" class="about-section section" aria-labelledby="about-title">
    <div class="container about-grid" id="approach">
      <div>
        <h2 id="about-title">About Digifender</h2>
        <p>Our team develops Digifender products and builds custom software for clients.</p>
      </div>
      <ol class="steps">
        <li>We ask who will use the software and what they need.</li>
        <li>We build a version you can try.</li>
        <li>We use your feedback to improve it.</li>
      </ol>
    </div>
  </section>`;

const contact = () => `
  <section id="contact" class="contact-section section" aria-labelledby="contact-title">
    <div class="container contact-grid">
      <div>
        <h2 id="contact-title">Contact Digifender</h2>
        <p>Tell us about your project or partnership.</p>
      </div>
      <div class="contact-email">
        <a href="mailto:hello@digifender.com">hello@digifender.com ${icon('diagonal')}</a>
        <button data-copy-email hidden>Copy email address</button>
        <span class="copy-status sr-only" role="status"></span>
        <a href="tel:+18336339838">(833) 633-9838 ${icon('diagonal')}</a>
      </div>
    </div>
  </section>`;

const signalHero = () => `
  <section class="signal-hero" id="home" aria-labelledby="hero-title">
    <div class="container signal-composition">
      <div class="hero-copy">
        <p class="eyebrow">Independent software studio</p>
        <h1 id="hero-title"><span class="line">We build software.</span> <span class="line"><em>We host websites.</em></span></h1>
        <p class="hero-lede">Digifender connects your business tools and automates routine tasks with custom apps.</p>
        <div class="hero-actions">
          ${button('Discuss a project', '#contact')}
          <a class="text-link" href="#products">Our products ${icon('down')}</a>
        </div>
      </div>
      <div class="signal-emblem" aria-hidden="true">
        <div class="emblem-motion">${mark('signal-gradient')}</div>
      </div>
    </div>
  </section>`;
const blueprintHero=()=>`<section class="blueprint-hero" id="home" aria-labelledby="hero-title"><div class="container"><div class="blueprint-composition"><figure class="foundation-drawing" aria-hidden="true"><div class="drawing-top"><span>DF—01 / THE FOUNDATION</span><span>+</span></div><div class="drawing-field"><div class="drawing-circle"></div><span class="drawing-axis axis-h"></span><span class="drawing-axis axis-v"></span><div class="emblem-motion">${mark('blueprint-gradient')}</div><span class="drawing-dimension">INDEPENDENT THINKING</span></div><figcaption><span>A CLEAR IDEA. A SHARED FOUNDATION.</span><span>01—03</span></figcaption></figure><div class="hero-copy"><p class="eyebrow"><span class="tiny-square"></span> Digifender / Software & systems</p><h1 id="hero-title"><span class="line"><span>Clarity first.</span></span><span class="line"><span><em>Possibility</em></span></span><span class="line"><span><em>follows.</em></span></span></h1><p class="hero-lede">Independent ideas. Deliberate engineering. <br>We make software, cloud systems, and brands with a purpose of their own.</p><div class="hero-actions">${button('See what we’re building','#products')}<a class="text-link" href="#contact">Talk through an idea ${icon('diagonal')}</a></div></div></div><div class="blueprint-baseline"><span>01 / THINK CLEARLY</span><span>02 / BUILD DELIBERATELY</span><span>03 / MAKE IT USEFUL</span></div></div></section>`;
export const variants={signal:{name:'Signal',number:'01',tagline:'Custom software and managed hosting',social:'We build software. We host websites.',description:'Digifender builds custom software, connects business tools, and offers managed website hosting in Val Verde, Texas.'},blueprint:{name:'Blueprint',number:'02',tagline:'Clarity first. Possibility follows.',description:'Independent ideas. Deliberate engineering. Digifender builds software, cloud systems, and brands with a purpose of their own.'}};
export function renderHome(variant,{css,js}) {const v=variants[variant];return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Digifender — ${v.tagline}</title><meta name="description" content="${v.description}"><link rel="canonical" href="https://digifender.com/"><meta name="robots" content="index,follow"><meta name="theme-color" content="#09172b"><meta property="og:type" content="website"><meta property="og:site_name" content="Digifender"><meta property="og:title" content="Digifender — ${v.tagline}"><meta property="og:description" content="${v.description}"><meta property="og:url" content="https://digifender.com/"><meta property="og:image" content="https://digifender.com/social.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Digifender — ${v.social || v.tagline}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://digifender.com/social.png"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/assets/manrope.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="/assets/${css}"><script defer src="/assets/${js}"></script></head><body class="design-${variant}">${header()}<main id="main">${variant==='signal'?signalHero():blueprintHero()}${capabilitiesSection()}${showcase()}${about()}${contact()}</main>${footer()}</body></html>`;}
