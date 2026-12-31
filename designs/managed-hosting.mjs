import {header,footer,button} from './pages.mjs';
// The owner supplied the current catalog prices. The sales rep confirms the base rate and terms.
const Q='Quote on request';
const addOns=[
 ['Domain and account',[
  ['Custom domain registration and management','We register and manage your domain, in your name.','Included'],
  ['Hosting, SSL and backups','Static hosting for your site.','Included'],
  ['Business email setup','Mailboxes and phone setup, including the DNS work.','$49 setup · Pass-through or $10/user/mo'],
  ['Extra pages','Additional pages on a template.','$25/page'],
  ['Site migration','Move a site from another builder, with domain and email transfer.','$99 setup'],
  ['Self-edit content dashboard','Edit your own content in a simple dashboard.','$99 setup · $5/mo'],
  ['Analytics setup and a periodic report','One place for website and listing insights, reviewed with your rep.','$0 setup · $10/mo'],
  ['Content updates','Small text, photo and hours changes, by request, billed in 15-minute increments.','$50/hr'],
  ['Update Pack','One hour of prepaid edits a month, rolls over one month.','$29/mo'],
  ['Priority support','Same-business-day edits for subscribers.','$10/mo']]],
 ['Lead capture and communication',[
  ['Contact form','A contact form with spam protection.','$25 setup · No monthly fee'],
  ['Quote or estimate request form','Photo upload and alerts included.','$75 setup · $5/mo'],
  ['Intake and new-client forms','Collect details from new clients before you meet.','$150 setup · $10/mo'],
  ['Click-to-call and click-to-text bar','A call and text bar for phones.','Included'],
  ['Missed-call text-back','An automatic text to callers you could not answer.','$49 setup · $29/mo'],
  ['Live chat','Chat routed to your phone or inbox, if you will answer it.','$49 setup · No monthly fee'],
  ['Website chat assistant','Answers questions about your site\'s own information, with handoff to phone or form.','$99 setup · $19/mo'],
  ['AI receptionist setup','Set up through a partner service.','$99 setup · Pass-through plus $20–$50/mo management'],
  ['Newsletter and text signup widget','Let visitors sign up for your newsletter or texts.','$25 setup']]],
 ['Booking, reservations and scheduling',[
  ['Online booking embed','For supported scheduling tools.','$49 setup · No monthly fee'],
  ['Restaurant reservations or waitlist link','Link visitors to your reservations or waitlist.','$25 setup'],
  ['Class and event registration','Registration with payment.','$99 setup · $10/mo'],
  ['Deposits and no-show protection','Set up in your booking tool.','$49 setup']]],
 ['Commerce, ordering and payments',[
  ['Online ordering integration','Works with your existing ordering platform: order buttons, menu sync checks and ordering links.','$99 setup · $10/mo'],
  ['Direct-ordering setup','Help taking orders without third-party delivery apps.','$49 setup'],
  ['Product catalog','A catalog of your products, without checkout.','$99 setup · Edits through the Update Pack'],
  ['Online store setup','Sell your products online. Up to 25 products, then $5 per product.','$199 setup · $15/mo'],
  ['Gift cards','Offer gift cards to your customers.','$49 setup'],
  ['Payment links, invoices and deposits','Through a hosted payment provider.','$49 setup'],
  ['Loyalty program page','A page that explains your loyalty program.','$49 setup'],
  ['Catering request form','Let customers request catering online, with an HTML catering menu.','$75 setup']]],
 ['Content and pages',[
  ['HTML menu page','A real web page menu, not a PDF, with updates.','$49 setup · Menu Care $10/mo or $25/update'],
  ['Blog or news section','Share news and posts on your site.','$99 setup'],
  ['Blog posts written with your approval','We write, you approve.','$50/post, or $49/mo for 1 post a month'],
  ['Photo gallery, portfolio, or before-and-after page','Show your work.','$49 setup · Edits through the Update Pack'],
  ['Events calendar','List your upcoming events.','$75 setup · $10/mo'],
  ['Specials and seasonal promo banners','Highlight current offers on your site. Included in the Update Pack.','$25/change'],
  ['Coupon or promo landing page','With a QR code.','$49/campaign'],
  ['Careers page','With an application form.','$75 setup · No monthly fee'],
  ['Reviews widget','Shows live reviews on your site.','$49 setup · No monthly fee'],
  ['Service-area pages','Pages for the areas you serve.','$50/page'],
  ['FAQ page','Answer common questions in one place.','$25 setup'],
  ['Team and staff bios','Introduce your people.','$25/person'],
  ['Other language versions','Spanish or other languages, human-reviewed.','$150 for 5 pages, or $25/page · +25% on updates']]],
 ['Local visibility',[
  ['Business profile setup and optimization','On the major search and map listing: categories, services, photos, hours, and links.','$99 setup'],
  ['Ongoing business profile management','Regular posts, photo uploads, holiday hours, questions, and review replies.','$39/mo'],
  ['Other listings','Setup on other major map, search and neighbourhood listings.','$49 setup'],
  ['Citation building','Consistent listings across directories.','$99 setup'],
  ['On-page local SEO','Titles, business data markup, and consistent name, address and phone details.','$99 setup'],
  ['Ongoing local search checks','Regular rank checks and one page improvement a month.','$99/mo'],
  ['Review-generation kit','A short review link, QR cards, message templates and a staff script.','$49 setup'],
  ['Automated review requests','By text or email after a visit or job.','$49 setup · $29/mo'],
  ['Review response management','We help you respond to reviews, up to about 20 a month.','$29/mo']]],
 ['Marketing',[
  ['Email newsletter setup','Signup form and template.','$75 setup'],
  ['Newsletter, done for you','We prepare your newsletter on a regular basis.','$49/send'],
  ['Text marketing setup','Opt-in and consent handling, and regular messages.','$99 setup · $29/mo plus 2–3¢/text'],
  ['Social links, feed embed and share previews','Connect your site to your social accounts.','$25 setup'],
  ['Social media posting','One platform, 8 posts a month.','$99/mo'],
  ['Local advertising setup','Search and local service listings.','$149 setup'],
  ['Ad campaign management','We run your search ad campaigns. You pay the ad spend.','$99/mo'],
  ['Social ad boost management','We run your boosted social posts. You pay the ad spend.','$99/mo'],
  ['Campaign landing pages','A page built for each campaign.','$99 setup · No monthly fee'],
  ['QR codes','For menus, reviews, ordering and Wi-Fi.','Free'],
  ['Print design','Cards, flyers and table tents. Printing at cost plus 20–30%.','$49/piece']]],
 ['Creative',[
  ['Smartphone photo session','With 20 edited photos.','$49 setup'],
  ['Professional photography','Arranged through a local photographer.','$250 setup'],
  ['Copywriting for pages','We write the words for your pages.','$25/page or $99 full site'],
  ['Logo design','A logo for your business.','$99 setup'],
  ['Brand kit','Logo, colours, fonts and templates.','$199 setup'],
  ['Short promo video or social reels pack','Short video for your promotions.','$99 setup']]],
 ['Compliance and accessibility',[
  ['Accessibility baseline on every build','Built following WCAG 2.1 AA practices: alt text, colour contrast, keyboard navigation, HTML menus and labelled forms.','Included'],
  ['Accessibility audit and fixes','For an existing or inherited site.','$149 setup'],
  ['Ongoing accessibility checks','After content changes.','$10/mo'],
  ['Privacy policy, cookie notice and terms templates','Templates only. These are not legal advice.','$25 setup']]],
 ['Advanced',[
  ['Client portal or member area','Built on an off-the-shelf tool.','$500 setup · $25/mo'],
  ['Customer accounts and order history','Through a platform feature.',Q],
  ['Integrations and automation','Such as form to spreadsheet or CRM.','$99 setup · $10/mo']]]
];

const steps = [
  'Meet your sales rep in person to discuss your website.',
  'Choose a basic site and any add-ons, or request a premium or bespoke site.',
  'Review the quote with your rep.',
];

// Keep all prices in the page so the catalog works without scripts.
const catalog = addOns.map(([category, items]) => `
  <details>
    <summary>${category}<span>${items.length} options</span></summary>
    <ul>
      ${items.map(([name, desc, price]) => `
        <li>
          <div><p class="hosting-name">${name}</p><p class="hosting-desc">${desc}</p></div>
          <p class="hosting-quote">${price}</p>
        </li>`).join('')}
    </ul>
  </details>`).join('');

export function renderManagedHosting(variant, {css}) {
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Managed website hosting in Val Verde, TX — Digifender</title>
  <meta name="description" content="Compare website hosting options and add-on prices in Val Verde, TX. Contact Digifender for a quote.">
  <link rel="canonical" href="https://digifender.com/managed-hosting">
  <meta name="robots" content="index,follow">
  <meta name="theme-color" content="#09172b">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/assets/manrope.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="/assets/${css}">
</head><body class="design-${variant} subpage">
${header(true)}
<main id="main">
  <section class="section hosting-hero" id="home" aria-labelledby="hosting-heading">
    <div class="container hosting-grid">
      <div>
        <p class="eyebrow">Serving Val Verde, TX</p>
        <h1 id="hosting-heading">Managed<br><em>website hosting</em></h1>
        <div class="hero-actions">
          ${button('View add-on prices', '#add-ons')}
          <a class="text-link" href="#contact">Get a quote</a>
        </div>
      </div>
      <div class="hosting-base" id="included">
        <h2 id="site-types">Basic sites</h2>
        <p>We host your website, manage your domain in your name, and handle SSL and backups.</p>
        <p>Ask your sales rep for the base price and a full list of what it covers.</p>
        <h2>Premium and bespoke sites</h2>
        <p>The base price covers basic sites only. Your rep quotes premium and bespoke sites separately.</p>
      </div>
    </div>
  </section>
  <section class="section" id="add-ons" aria-labelledby="addons-heading">
    <div class="container hosting-grid">
      <div class="hosting-guide">
        <h2 id="addons-heading">Add-on prices</h2>
        <p>These are current customer prices. Your options depend on your site.</p>
        <p>You pay the provider directly for third-party platform fees.</p>
        <p><a href="/legal/managed-hosting">Read the managed hosting terms</a>.</p>
        <a class="text-link" href="tel:+18336339838">Call (833) 633-9838</a>
      </div>
      <div class="hosting-catalog">${catalog}</div>
    </div>
  </section>
  <section class="section" id="how" aria-labelledby="how-heading">
    <div class="container hosting-grid">
      <h2 id="how-heading">How to get a quote</h2>
      <ol class="steps">${steps.map(step => `<li>${step}</li>`).join('')}</ol>
    </div>
  </section>
  <section class="contact-section section" id="contact" aria-labelledby="contact-heading">
    <div class="container contact-grid">
      <div id="faq">
        <h2 id="contact-heading">Talk to your rep</h2>
        <p>Your sales rep handles hosting questions and support. Ask your rep about upgrades or cancellation terms.</p>
      </div>
      <div class="contact-email">
        <a href="tel:+18336339838">Call (833) 633-9838</a>
        <a href="mailto:hello@digifender.com?subject=Managed%20hosting">hello@digifender.com</a>
      </div>
    </div>
  </section>
</main>
${footer(true)}
</body></html>`;
}
