// Shared by the static renderer and the browser. Money stays in integer minor units.
export function formatPrice(option,quantity=1){
 if(!option||!Number.isSafeInteger(option.priceMinor))return '';
 return `${option.currency} ${new Intl.NumberFormat('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2}).format(option.priceMinor*quantity/100)}`;
}
export function getVariant(product,key){
 return key===undefined||key===null||key===''?product?.variants?.[0]:product?.variants?.find(v=>v.key===key);
}
export function selectionKey(item){return `${item.id}:${item.variant}`;}
export function normaliseSelection(items,products){
 const result=[];
 for(const item of Array.isArray(items)?items:[]){
  if(!Number.isInteger(item?.id)||!Number.isInteger(item?.qty)||item.qty<1||item.qty>99)continue;
  const product=products.find(p=>p.id===item.id),variant=getVariant(product,item.variant);
  if(!variant)continue;
  const existing=result.find(row=>row.id===item.id&&row.variant===variant.key);
  if(existing)existing.qty=Math.min(99,existing.qty+item.qty);
  else if(result.length<50)result.push({id:item.id,variant:variant.key,qty:item.qty});
 }
 return result;
}
export function inquiryLines(items,products){
 return items.map(item=>{
  const p=products.find(p=>p.id===item.id),v=getVariant(p,item.variant);
  return v?`• ${p.full} (${v.label}) × ${item.qty} — ${formatPrice(v)} each; ${formatPrice(v,item.qty)} for this line`:'';
 }).filter(Boolean);
}
