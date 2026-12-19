import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import './build.mjs';
import {products,collections} from './data.mjs';
import {formatPrice} from './public/product-options.js';
const root=fileURLToPath(new URL('./dist/',import.meta.url)),pages=JSON.parse(await readFile(root+'pages.json','utf8')),titles=new Set();let links=0;
for(const page of pages){const html=await readFile(root+page.path.slice(1)+'index.html','utf8'),title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title);assert.ok(!titles.has(title),'duplicate title '+title);titles.add(title);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,page.path+' needs one h1');assert.match(html,/<meta name="description" content="[^\"]+"/);assert.ok(!html.includes('undefined'),page.path+' contains undefined');assert.ok(!html.includes('Add to cart'),page.path+' must use inquiries');assert.match(html,/https:\/\/wa.me\/971528997023/);const structured=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert.equal(structured['@context'],'https://schema.org');
 const product=products.find(p=>page.path==='/honey/'+p.slug+'/');if(product){const entity=structured['@graph'].find(v=>v['@type']==='Product');assert.equal(entity.offers.length,product.variants.length);for(const [i,v]of product.variants.entries()){assert.ok(html.includes(formatPrice(v)),page.path+' missing listed price');assert.ok(html.includes('data-size-option="'+v.key+'"'));assert.equal(entity.offers[i].price,(v.priceMinor/100).toFixed(2));assert.equal(entity.offers[i].priceCurrency,v.currency);await access(path.join(root,v.image));}}
 for(const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){const uri=match[1].replaceAll('&amp;','&').split('?')[0].split('#')[0],target=path.join(root,decodeURIComponent(uri));await access(uri.endsWith('/')?path.join(target,'index.html'):target).catch(()=>assert.fail(page.path+' broken local link: '+uri));links++;}
}
assert.equal(products.length,11);assert.equal(collections.length,17);assert.equal(pages.length,47);const sitemap=await readFile(root+'sitemap.xml','utf8');assert.ok(!sitemap.includes('/404/'));assert.equal((sitemap.match(/<url>/g)||[]).length,pages.length-1);
console.log(`PASS: ${pages.length} unique complete pages, ${links} local links/assets, 11 product pages, 17 audience guides, structured data and sitemap.`);
