import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const whumpoSource=path.resolve(root,process.env.WHUMPO_LEGAL_SOURCE||'vendor/whumpo-legal-published');
export const groups=[
  {id:'digifender',name:'Digifender',route:'/legal',description:'Notices for digifender.com, managed website hosting and company correspondence.'},
  {id:'whumpo',name:'Whumpo',route:'/legal/whumpo',description:'Accounts, AI-assisted workspaces and hosted services.',scope:'These policies cover Whumpo accounts, AI tools and hosted services.',productLinks:[{label:'Visit Whumpo',href:'https://whumpo.com/'}]},
  {id:'chapelcloud',name:'ChapelCloud',route:'/legal/chapelcloud',description:'The church technology website, inquiries and the boundary with contracted services.',scope:'These policies cover ChapelCloud’s public website and inquiries. Church software, hardware and managed IT engagements require their own scoped agreements.',productLinks:[{label:'Visit ChapelCloud',href:'https://chapel.cloud/'}]},
  {id:'labthrift',name:'LabThrift',route:'/legal/labthrift',description:'The guides, Lab plan notebook and ByteRush learning app.',scope:'These policies cover LabThrift’s guides, the Lab plan notebook and the ByteRush learning app.',productLinks:[{label:'Visit LabThrift',href:'https://labthrift.com/'},{label:'Open Lab plan',href:'https://plan.labthrift.com/'},{label:'Open ByteRush',href:'https://app.labthrift.com/'}]},
  {id:'thegametin',name:'The Game Tin',route:'/legal/thegametin',description:'Offline games for Android and iOS.',scope:'How the game handles local saves, motion controls, beta testing and requests for help.'},
  {id:'openhost',name:'OpenHost',route:'/legal/openhost',description:'The OpenHost website, waitlist and hosting service.',scope:'The OpenHost website and waitlist are open now. These policies cover them today, and the hosting service from the day it opens.',productLinks:[{label:'Visit OpenHost',href:'https://openhost.pro/'}]},
  {id:'backshift',name:'Backshift',route:'/legal/backshift',description:'The Backshift website, waitlist and a service that coordinates coding agents across your repositories.',scope:'The Backshift website and waitlist are open now. These policies cover them today, and the service from the day it opens.',productLinks:[{label:'Visit Backshift',href:'https://backshift.cloud/'}]},
];

const company=[
  {slug:'privacy',file:'privacy.md',title:'Website Privacy Notice',summary:'Information handled by this company website and in correspondence.'},
  {slug:'terms',file:'website-terms.md',title:'Website Terms',summary:'Terms for browsing this company website.'},
  {slug:'managed-hosting',file:'managed-hosting.md',title:'Managed Hosting Terms',summary:'Quotes, payment, cancellation, refunds and domain ownership for hosted websites.'},
  {slug:'copyright',file:'copyright.md',title:'Copyright and Legal Contact',summary:'Report a concern or contact Digifender about its products.'},
];
const whumpo=[
  {slug:'terms',file:'terms-of-service.md',title:'Terms of Service',summary:'Your account, content, AI assistance and the private preview.'},
  {slug:'privacy',file:'privacy-policy.md',title:'Privacy Policy',summary:'Information, AI processing, retention and your choices.'},
  {slug:'acceptable-use',file:'acceptable-use.md',title:'Acceptable Use Policy',summary:'Content rules, responsible use and reporting concerns.'},
  {slug:'cookies',file:'cookies.md',title:'Cookie Notice',summary:'Account cookies, browser storage and third-party technologies.'},
  {slug:'copyright',file:'copyright.md',title:'Copyright and Abuse Policy',summary:'Copyright notice and counter-notice procedures.'},
  {slug:'providers',file:'service-providers.md',title:'Service Providers',summary:'Infrastructure, AI processing and optional connections.'},
];
const other={
  thegametin:[
    {slug:'privacy',file:'privacy.md',title:'Privacy Policy',summary:'Local game progress, tilt controls, testing and support for The Game Tin.'},
  ],
  openhost:[
    {slug:'terms',file:'terms.md',title:'Terms of Service',summary:'Account, hosting, billing, AI authority and cancellation terms.'},
    {slug:'privacy',file:'privacy.md',title:'Privacy Policy',summary:'The waitlist, accounts, apps, AI processing, retention and your rights.'},
    {slug:'acceptable-use',file:'acceptable-use.md',title:'Acceptable Use Policy',summary:'Rules for workloads, authorized testing, automation and abuse reports.'},
    {slug:'cookies',file:'cookies.md',title:'Cookie Notice',summary:'What the website and hosting service keep in your browser.'},
    {slug:'copyright',file:'copyright.md',title:'Copyright and Abuse Policy',summary:'How to report infringement or abuse, and how to respond to a report.'},
    {slug:'providers',file:'providers.md',title:'Service Providers',summary:'The companies that handle information for OpenHost.'},
  ],
  backshift:[
    {slug:'terms',file:'terms.md',title:'Terms of Use',summary:'Early access, AI-written code, your accounts, prices and refunds.'},
    {slug:'privacy',file:'privacy.md',title:'Privacy Policy',summary:'What stays on your computer, what reaches our servers, and your choices.'},
    {slug:'acceptable-use',file:'acceptable-use.md',title:'Acceptable Use Policy',summary:'Rules for agents, repositories and accounts, and how to report a problem.'},
    {slug:'cookies',file:'cookies.md',title:'Cookie and Storage Notice',summary:'What the website and the browser app keep in your browser.'},
    {slug:'providers',file:'providers.md',title:'Service Providers',summary:'Who runs the website and service, and the services you connect.'},
  ],
  chapelcloud:[
    {slug:'terms',file:'terms.md',title:'Terms of Service',summary:'Website use, inquiries and separately agreed church technology services.'},
    {slug:'privacy',file:'privacy.md',title:'Privacy Policy',summary:'Website requests, correspondence and service-specific data responsibilities.'},
    {slug:'cookies',file:'cookies.md',title:'Cookie Notice',summary:'Website storage, delivery and security technologies.'},
  ],
  labthrift:[
    {slug:'terms',file:'terms.md',title:'Terms of Service',summary:'Educational guides, planning tools and the ByteRush learning app.'},
    {slug:'privacy',file:'privacy.md',title:'Privacy Policy',summary:'Passkeys, notebook data, learning progress and technical information.'},
    {slug:'cookies',file:'cookies.md',title:'Cookie and Storage Notice',summary:'Browser preferences, local app data and Cloudflare technologies.'},
  ],
};
// Policies in effect can appear in search results. Set `noindex:true` to keep one out.
export const policies=groups.flatMap(group=>{
  const list=group.id==='digifender'?company:group.id==='whumpo'?whumpo:other[group.id];
  return list.map(item=>{
    const route=`${group.route}/${item.slug}`;
    const base=group.id==='whumpo'?whumpoSource:path.join(root,'content',group.id==='digifender'?'':group.id);
    return {...item,group:group.name,groupId:group.id,groupRoute:group.route,route,
      pdfRoute:route+'.pdf',printRoute:route+'/print',noindex:item.noindex??false,source:path.join(base,item.file)};
  });
});
