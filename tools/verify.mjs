import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.join(root,'dist');
const {pages}=JSON.parse(await readFile(path.join(root,'.evidence/build-manifest.json'),'utf8'));
const htmlByRoute=new Map();
for(const page of pages) {
  const file=page.route==='/'?'index.html':page.route.slice(1)+'.html';
  const html=await readFile(path.join(dist,file),'utf8');
  htmlByRoute.set(page.route,html);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`${page.route}: one descriptive h1`);
  assert(!/<iframe\b|<form\b/i.test(html),`${page.route}: no embeds or forms`);
  const scripts=[...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g)].map(m=>m[0]);
  assert.deepEqual(scripts,page.kind==='print'?['<script defer src="/legal-actions.js"></script>']:[],`${page.route}: only the print view loads its local print control`);
  assert(!/Alexa Faith|Ender Raven|50\/50|EIN application|Owner Decision Record/.test(html),'Private company records must not be published');
  assert(html.includes(`rel="canonical" href="https://digifender.com${page.canonical||page.route}"`),'Canonical URL');
}
let checked=0;
for(const [route,html] of htmlByRoute) {
  for(const match of html.matchAll(/(?:href|src)="([^"\s]+)"/g)) {
    const href=match[1].replace(/&amp;/g,'&');
    if(!href.startsWith('/')&&!href.startsWith('#'))continue;
    const url=new URL(href,`https://digifender.com${route}`);
    const target=htmlByRoute.get(url.pathname);
    if(target) {
      if(url.hash)assert(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),`${route}: broken fragment ${href}`);
    } else {
      assert(!url.hash,`${route}: unexpected asset fragment ${href}`);
      await readFile(path.join(dist,url.pathname.slice(1)));
    }
    checked++;
  }
}
const publicFiles=[];
async function walk(directory,prefix='') {
  for(const entry of await readdir(directory,{withFileTypes:true})) {
    if(entry.isDirectory())await walk(path.join(directory,entry.name),prefix+entry.name+'/');
    else publicFiles.push(prefix+entry.name);
  }
}
await walk(dist);
assert(publicFiles.every(f=>/\.html$|\.css$|\.svg$|^legal-actions\.js$|^legal\/.+\.pdf$|^(social|apple-touch-icon)\.png$|^robots\.txt$|^sitemap\.xml$|^_headers$|^_redirects$|^\.well-known\/assetlinks\.json$/.test(f)),'Unexpected public artifact');
// Digital Asset Links for Adminifender passkeys on digifender.com: Android app statements only, fingerprints in colon hex.
const assetLinks=JSON.parse(await readFile(path.join(dist,'.well-known/assetlinks.json'),'utf8'));
assert(Array.isArray(assetLinks)&&assetLinks.length>0,'assetlinks.json lists statements');
for(const statement of assetLinks) {
  assert.equal(statement.target?.namespace,'android_app','assetlinks.json targets Android apps only');
  assert(/^com\.digifender\.adminifender(\.staging)?$/.test(statement.target.package_name),'assetlinks.json names an Adminifender package');
  assert(statement.target.sha256_cert_fingerprints.every(f=>/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(f)),'assetlinks.json fingerprints are SHA-256');
  assert(statement.relation.includes('delegate_permission/common.get_login_creds'),'assetlinks.json delegates login credentials');
}
for(const document of pages.filter(p=>p.kind==='document')) {
  const pdf=await readFile(path.join(dist,document.pdfRoute.slice(1)));
  assert.equal(pdf.subarray(0,5).toString(),'%PDF-','Valid PDF signature');
  assert(htmlByRoute.get(document.route).includes(`href="${document.pdfRoute}" download`));
  assert(htmlByRoute.get(document.route).includes(`href="${document.printRoute}"`));
  assert(htmlByRoute.has(document.printRoute),'Print copy exists');
}
for(const group of ['chapelcloud','labthrift','openhost','backshift'])assert(htmlByRoute.get('/legal').includes(`href="/legal/${group}"`),'All product groups linked');
const home=htmlByRoute.get('/');
for(const [card,group] of [['whumpo','whumpo'],['chapel','chapelcloud'],['lab','labthrift']]) {
  const showcase=home.match(new RegExp(`<article class="project-showcase project-${card}"[\\s\\S]*?<\\/article>`))?.[0];
  assert(showcase?.includes(`href="/legal/${group}"`),`${group}: homepage showcase links to its policies`);
  assert(!/draft policies/i.test(showcase),`${group}: homepage policy link has no draft label`);
}
for(const slug of ['terms','privacy','acceptable-use','cookies','providers'])assert(htmlByRoute.has('/legal/backshift/'+slug),`backshift ${slug}: published`);
for(const [route,html] of htmlByRoute)assert(!/Drafts? for review|Draft (?:updated|website terms)|not yet adopted|pending adoption|this draft|these drafts/i.test(html),`${route}: no draft notice`);
for(const page of pages.filter(p=>p.noindex))assert(htmlByRoute.get(page.route).includes('content="noindex,follow"'),`${page.route}: kept out of search`);
for(const document of pages.filter(p=>p.kind==='document')){
  const html=htmlByRoute.get(document.route);
  assert(/Effective (?:December (?:19|31), 2026|January 2, 2027)/.test(html),`${document.route}: has an effective date`);
  assert(!/proposed terms|before adoption|TO BE DESIGNATED|remains? to be finalized|Muse Spark|OpenCode Go and Muse/i.test(html),`${document.route}: no unfinished wording`);
  assert(document.index,`${document.route}: open to search`);
}
// The headers file is applied on top of the Worker, so it must not hide a policy that is open to search.
const hidden=[...(await readFile(path.join(dist,'_headers'),'utf8')).matchAll(/^(\/\S*)\n(?:[ \t].*\n)*?[ \t]+X-Robots-Tag: noindex/gm)].map(m=>m[1]);
assert.deepEqual(hidden,['/legal/*/print','/legal/*.pdf'],'Only print and PDF copies are hidden from search');
// Copyright pages describe the legal contact only.
for(const route of ['/legal/copyright','/legal/whumpo/copyright','/legal/openhost/copyright'])assert(!/designated (?:copyright )?agent|safe[- ]harbor/i.test(htmlByRoute.get(route)),`${route}: no agent claim`);
// Every product with a liability limit uses the same one.
for(const route of ['/legal/managed-hosting','/legal/whumpo/terms','/legal/openhost/terms','/legal/backshift/terms','/legal/labthrift/terms','/legal/chapelcloud/terms'])assert(/US \$100 or the amount you paid us for [^.]*? in the 3 months before/.test(htmlByRoute.get(route)),`${route}: shared liability limit`);
const tinPolicy=htmlByRoute.get('/legal/thegametin/privacy');
assert(tinPolicy.includes('The Game Tin Privacy Policy') && tinPolicy.includes('Tilt Maze') && tinPolicy.includes('hello@digifender.com'));
assert(htmlByRoute.get('/legal').includes('href="/legal/thegametin/privacy"'));
for(const route of ['/legal/thegametin','/legal/thegametin/privacy','/legal/thegametin/privacy/print']){
  assert(!/COMPANY WEBSITE/i.test(htmlByRoute.get(route).replaceAll('company website privacy notice','')),route);
}
console.log(`Verified ${pages.length} pages, ${checked} internal links and ${publicFiles.length} public files.`);
