import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products} from './data.mjs';
import {formatPrice,getVariant,normaliseSelection,inquiryLines} from './public/product-options.js';

test('every published option has an explicit size, AED price and its product photo',()=>{
 for(const p of products){
  assert.ok(p.variants.length);assert.equal(new Set(p.variants.map(v=>v.key)).size,p.variants.length);
  for(const v of p.variants){assert.match(v.key,/^[a-z0-9-]+$/);assert.ok(v.label);assert.ok(Number.isSafeInteger(v.priceMinor)&&v.priceMinor>=0);assert.equal(v.currency,'AED');assert.ok(v.images.includes(v.image));assert.match(v.image,/^\/images\//);assert.ok(v.sourceUrl.startsWith('https://lukonyshoney.com/product/'));}
 }
});

test('old inquiry rows migrate, unknown options are rejected and quantities merge per size',()=>{
 const original=products[0],v=getVariant(original),fixture={...original,variants:[v,{...v,key:'test-size',label:'Test size',priceMinor:12345}]};
 const input=[{id:original.id,qty:2},{id:original.id,variant:v.key,qty:3},{id:original.id,variant:'test-size',qty:1},{id:original.id,variant:'unknown',qty:1},{id:original.id,qty:-1},{id:999999,qty:1},{id:original.id,qty:100}];
 assert.deepEqual(normaliseSelection(input,[fixture]),[{id:original.id,variant:v.key,qty:5},{id:original.id,variant:'test-size',qty:1}]);
 assert.deepEqual(normaliseSelection(null,products),[]);
});

test('unit prices and WhatsApp line totals use integer money and preserve each size',()=>{
 assert.equal(formatPrice({priceMinor:5530,currency:'AED'},3),'AED 165.90');
 const p=products[0],v=getVariant(p),line=inquiryLines([{id:p.id,variant:v.key,qty:3}],products)[0];
 assert.ok(line.includes(`(${v.label}) × 3`));assert.ok(line.includes(formatPrice(v)+' each'));assert.ok(line.includes(formatPrice(v,3)+' for this line'));
 assert.deepEqual(inquiryLines([{id:p.id,variant:'unknown',qty:1}],products),[]);
});
