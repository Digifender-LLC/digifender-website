// Managed hosting page: no editorial placeholders, current customer prices only (no later/founding/cost/vendor terms), one h1, a price or "Quote on request" on every add-on. Run after `pnpm build`.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
for (const variant of ['signal','blueprint']) {
 const dir=new URL(`../designs/releases/${variant}/public/`,import.meta.url);
 const html=await readFile(new URL('managed-hosting.html',dir),'utf8');
 const home=await readFile(new URL('index.html',dir),'utf8');
 const main=html.split('<main')[1].split('</main>')[0];
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
 const addOnSection=main.split('id="add-ons"')[1].split('id="how"')[0];
 const items=(addOnSection.match(/<li>/g)||[]).length;
 assert.equal(items,77,'complete current catalog');
 assert.equal((addOnSection.match(/<details>/g)||[]).length,10,'service categories');
 const quotes=[...addOnSection.matchAll(/<p class="hosting-quote">([^<]*)<\/p>/g)].map(m=>m[1]);
 assert.equal(quotes.length,items);
 for (const q of quotes)assert.match(q,/^(?:Quote on request|Included|Free|.*\$\d.*)$/,`add-on price: ${q}`);
 assert.ok(!main.includes('Quoted in person'));
 assert.ok(addOnSection.includes('current customer prices') && addOnSection.includes('Your options depend on your site.'));
 assert.ok(addOnSection.includes('You pay the provider directly for third-party platform fees.'));
 assert.doesNotMatch(html,/PLACEHOLDER|owner to (?:answer|confirm|add)/i);
 assert.ok(main.includes('Ask your sales rep for the base price') && main.includes('base price covers basic sites only'));
 assert.ok(main.includes('Your rep quotes premium and bespoke sites separately.'));
 assert.ok(main.includes('Serving Val Verde, TX'));
 assert.ok(main.includes('href="/legal/managed-hosting"'),'link to the terms');
 assert.ok(main.includes('href="tel:+18336339838">Call (833) 633-9838</a>'));
 assert.ok(main.includes('href="mailto:hello@digifender.com?subject=Managed%20hosting"'));
 assert.ok(html.includes('href="#contact"') && html.includes('href="/#products"'));
 assert.ok((await readFile(new URL('sitemap.xml',dir),'utf8')).includes('<loc>https://digifender.com/managed-hosting</loc>'));
 assert.deepEqual([...new Set(html.match(/href="tel:[^"]*"/g))],['href="tel:+18336339838"']);
 assert.ok(home.includes('<a href="/managed-hosting">Managed hosting</a>'),'homepage nav link');
 assert.ok(html.includes('href="/managed-hosting" aria-current="page"'),'subpage nav link');
 // Page content (excluding the shared site header/footer): no future/founding terms, internal costs, forbidden words or vendor names.
 const text=main.replace(/<[^>]+>/g,' ');
 assert.doesNotMatch(text,/\bLater\b/);
 assert.doesNotMatch(text,/founding|grandfather|Your cost|\bmargin\b|Agencies charge|Vendors charge/i);
 assert.doesNotMatch(text,/[€£¥]/);
 assert.doesNotMatch(text,/uptime|\bSLA\b|guarantee|certified|SOC ?2|testimonial|ADA[ -]compliant|lawsuit-proof/i);
 assert.doesNotMatch(text,/\b(?:Square|Toast|ChowNow|Wix|Thryv|Hibu|NiceJob|Birdeye|Podium|Mailchimp|Twilio|Google|Yelp|Facebook|Nextdoor|Apple|Bing|Shopify|Stripe|PayPal|Presence|Growth|Pro|Squarespace|DoorDash|Grubhub|OpenTable|Resy|Tock|BrightLocal|MailerLite|Workspace|M365)\b/);
 assert.doesNotMatch(html,/Pricing Sheet/i);
}
console.log('managed hosting page ok');
