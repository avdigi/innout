'use strict';
const icons = {
  qr:'<rect x="3" y="3" width="6" height="6" rx=".6"/><rect x="15" y="3" width="6" height="6" rx=".6"/><rect x="3" y="15" width="6" height="6" rx=".6"/><path d="M15 15h3v3h3v3h-6v-3m6-5v2"/>',
  burger:'<path d="M3 10c.5-4 4-7 9-7s8.5 3 9 7H3Zm0 8h18c-.2 2-1.4 3-3.5 3h-11C4.5 21 3.3 20 3 18Zm0-4c2-2 3.5 2 6 0s3.5 2 6 0 3 1.5 6 0"/>',
  bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  fries:'<path d="m4 10 2 11h12l2-11c-4 2-11 2-16 0ZM6 10V5h3v6m1 0V2h3v9m2 0V4h3v7"/>',
  drink:'<path d="m5 8 2 13h10l2-13M4 7h16M12 7l2-5h4"/>',
  bag:'<path d="m7 3 2 1 3-1 3 1 2-1 2 18H5L7 3Z"/><path d="M9 13c0-1.5 1.2-2.6 3-2.6s3 1.1 3 2.6H9Zm0 3h6"/>',
  receipt:'<path d="M5 3l2 1 2-1 3 1 3-1 2 1 2-1v18l-3-1.5-4 1.5-4-1.5L5 21V3Z"/><path d="M8.5 8h7m-7 4h7m-7 4h4"/>',
  show:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h7m-7 4h10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const menu = [
  ['double','Double-Double','Two patties, two cheese slices','Burgers','#f9edda'],
  ['cheese','Cheeseburger','One patty, one cheese slice','Burgers','#f5e5d7'],
  ['hamburger','Hamburger','Single beef patty','Burgers','#e8ecdf'],
  ['fries','French Fries','Fresh-cut potatoes','Fries','#f9edc9'],
  ['animal','Animal Style Fries','Cheese, spread, grilled onions','Fries','#f4e4d5'],
  ['shake','Milkshake','Chocolate, vanilla or strawberry','Drinks','#f4e3e2'],
  ['soda','Fountain Drink','Choose a drink and size','Drinks','#e0eceb'],
  ['grilled','Grilled Cheese','Melted cheese on a toasted bun','Burgers','#f6ecd7'],
  ['lemonade','Lemonade','Pink or lite pink lemonade','Drinks','#f3e4dc'],
  ['puppy','Puppy Patty','Plain beef patty, no added salt','Burgers','#f7ead9']
].map(([id,name,description,category,tint])=>({id,name,description,category,tint}));
const itemFor = id => menu.find(v=>v.id===id);
const choices = {
  Style:['Classic','Animal Style'],Bun:['Toasted bun','Protein Style (lettuce wrap)'],Onions:['No onions','Fresh onions','Grilled onions'],
  Lettuce:['Regular','No lettuce','Extra lettuce'],Tomato:['Regular','No tomato','Extra tomato'],Spread:['Regular','No spread','Extra spread'],
  Pickles:['No pickles','Add pickles'],Chilies:['No chilies','Add chopped chilies'],Salt:['Regular salt','No salt','Extra salt'],
  Cook:['Regular','Light','Light well','Well done'],Cheese:['With cheese','No cheese'],'Grilled onions':['With grilled onions','No grilled onions'],
  Flavor:['Strawberry','Chocolate','Vanilla','Neapolitan'],Drink:['Coca-Cola','Diet Coke','Cherry Coke','7UP','Dr Pepper','Barq’s Root Beer','Iced tea'],
  Lemonade:['Pink lemonade','Lite pink lemonade'],Size:['Medium','Small','Large','Extra large'],Ice:['Regular ice','Light ice','No ice']
};
function defaults(id) {
  if(id==='puppy') return {};
  const category=itemFor(id).category;
  let keys;
  if(category==='Burgers') keys=[...(id==='grilled'?[]:['Style']),'Bun','Onions','Lettuce','Tomato','Spread','Pickles','Chilies'];
  else if(category==='Fries') keys=['Salt','Cook',...(id==='animal'?['Cheese','Spread','Grilled onions']:[])];
  else keys=id==='shake'?['Flavor']:[id==='soda'?'Drink':'Lemonade','Size','Ice'];
  return Object.fromEntries(keys.map(k=>[k,choices[k][0]]));
}
// All food artwork is decorative. The adjacent labels carry the full meaning.
function foodIcon(name, excluded=false) {
  const symbol = id => '<use href="assets/food-icons.svg#'+id+'"></use>';
  return '<svg class="food-icon" aria-hidden="true" focusable="false" viewBox="0 0 32 32">'+symbol(name)+(excluded?symbol('no'):'')+'</svg>';
}
const optionSymbols = {
  Style:['hamburger','animal-burger'], Bun:['bun','lettuce'], Onions:['onion','onion','grilled-onion'],
  Lettuce:'lettuce', Tomato:'tomato', Spread:'spread', Pickles:'pickles', Chilies:'chilies', Salt:'salt',
  Cook:['fries','light-fries','light-well-fries','well-fries'], Cheese:'cheese-slice', 'Grilled onions':'grilled-onion',
  Flavor:['shake','chocolate','vanilla','neapolitan'], Drink:['soda','diet','cherry','lime','pepper','rootbeer','tea'],
  Lemonade:['lemonade','lite-lemonade'], Size:['size-medium','size-small','size-large','size-extra-large'], Ice:'ice'
};
function optionIcon(key,value) {
  const symbols=optionSymbols[key];
  const name=Array.isArray(symbols)?symbols[choices[key].indexOf(value)]:symbols;
  return foodIcon(name,value.startsWith('No '));
}
function orderDetails(row) {
  if(row.id==='puppy') return [
    {icon:foodIcon('puppy'),label:'Plain beef patty only'},
    {icon:foodIcon('salt',true),label:'No added salt'}
  ];
  const base=defaults(row.id);
  return Object.keys(base).filter(key=>
    (row.options.Style==='Animal Style'&&['Pickles','Spread'].includes(key))||key==='Onions'||
    ['Drink','Size','Flavor','Lemonade'].includes(key)||row.options[key]!==base[key]
  ).map(key=>{
    const value=row.options[key];
    const label=key==='Spread'&&value==='Regular'?'Regular spread':key==='Cook'?value+' fries':
      key==='Size'?value+' size':key==='Flavor'?value+' shake':value;
    return {icon:optionIcon(key,value),label};
  });
}
function detailList(row) {
  return '<ul class="food-details">'+orderDetails(row).map(detail=>
    '<li>'+detail.icon+'<span>'+escapeHTML(detail.label)+'</span></li>'
  ).join('')+'</ul>';
}
function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
const orderKey='order-board.current.v1',savedKey='order-board.saved.v1';
function validRows(rows){return Array.isArray(rows)&&rows.every(r=>r && itemFor(r.id)&&Number.isInteger(r.qty)&&r.qty>0&&r.qty<=99&&typeof r.options==='object'&&r.options&&Object.keys(defaults(r.id)).every(k=>choices[k].includes(r.options[k])))}
let current=load(orderKey,[]);if(!validRows(current))current=[];
let saved=load(savedKey,[]);if(!Array.isArray(saved))saved=[];saved=saved.filter(s=>s&&typeof s.name==='string'&&validRows(s.rows)&&s.rows.length);
let category='All items', editing=null, pendingLoad=null, timer;
const total=rows=>rows.reduce((n,r)=>n+r.qty,0);
const countText=n=>n+' '+(n===1?'item':'items');
function notify(message){clearTimeout(timer);$('announce').textContent=message;timer=setTimeout(()=>{$('announce').textContent=''},2800)}
function setStorage(key,data){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
function changeOrder(){drawOrder();if(!setStorage(orderKey,current))notify('This order will last for this visit only.')}
function menuPicture(item) {
  const image='<img src="assets/'+item.id+'.webp" alt="">';
  return '<span class="picture" style="--tint:'+item.tint+'">'+image+'</span>';
}
function drawMenu(){
  $('filters').innerHTML=['All items','Burgers','Fries','Drinks'].map((v,i)=>'<button class="filter" data-act="filter" data-cat="'+v+'" aria-pressed="'+(category===v)+'">'+icon(['grid','burger','fries','drink'][i])+v+'</button>').join('');
  $('grid').innerHTML=menu.filter(m=>category==='All items'||m.category===category).map(m=>'<button class="item-card" data-act="customize" data-id="'+m.id+'" aria-label="Customize '+m.name+'">'+menuPicture(m)+'<span class="card-foot"><span><span class="item-name">'+foodIcon(m.id)+m.name+'</span><span class="item-desc">'+m.description+'</span></span><span class="plus">'+icon('plus')+'</span></span></button>').join('');
}
function drawOrder(){
  const n=total(current),disabled=n?'':' disabled';
  $('order').innerHTML='<div class="order-head">'+icon('receipt')+'<h2 id="order-title">Your order</h2><span class="count">'+countText(n)+'</span></div>'+
  (n?current.map((r,i)=>'<div class="ticket-line"><strong class="ticket-name">'+foodIcon(r.id)+r.qty+' × '+itemFor(r.id).name+'</strong>'+detailList(r)+'<div class="line-controls"><button class="text-btn" data-act="edit" data-i="'+i+'" aria-label="Edit '+itemFor(r.id).name+'">Edit</button><button class="text-btn" data-act="remove" data-i="'+i+'" aria-label="Remove '+itemFor(r.id).name+'">Remove</button></div></div>').join(''):'<div class="empty"><span class="empty-art">'+icon('bag')+'</span><h3>Your order is empty</h3><p>Choose a menu item to get started.</p></div>')+
  '<div class="order-actions"><button class="primary" data-act="show"'+disabled+'>'+icon('show')+'Show at counter</button><button class="outline" data-act="save"'+disabled+'>'+icon('bookmark')+'Save order</button></div>';
  $('mobile-order').innerHTML=icon('receipt')+'View order · '+countText(n);$('mobile-order').hidden=!n;
}
const modal=$('modal');
function display(title,body,footer='',counter=false){
  modal.className=counter?'counter':'';
  $('dialog-body').innerHTML='<div class="dialog-head"><h2 id="dialog-title">'+escapeHTML(title)+'</h2><button class="icon-btn" data-act="close" aria-label="Close">'+icon('close')+'</button></div><div class="dialog-content">'+body+'</div>'+footer;
  if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function drawFields(){
  if(editing.id==='puppy') return detailList(editing);
  const {options}=editing;
  return Object.keys(options).filter(k=>k!=='Lettuce'||options.Bun!==choices.Bun[1]).map(k=>'<fieldset><legend>'+k+'</legend><div class="chips">'+choices[k].map((v,i)=>'<button type="button" class="chip" data-act="option" data-key="'+k+'" data-i="'+i+'" aria-pressed="'+(v===options[k])+'">'+optionIcon(k,v)+escapeHTML(v)+(v===options[k]?icon('check'):'')+'</button>').join('')+'</div></fieldset>').join('');
}
function customize(id,index=null){
  editing=index===null?{id,qty:1,options:defaults(id),index}:Object.assign(structuredClone(current[index]),{index});
  display(itemFor(id).name,drawFields(),'<div class="dialog-actions"><div class="stepper"><button data-act="minus" aria-label="Decrease quantity">'+icon('minus')+'</button><b id="qty"></b><button data-act="plus" aria-label="Increase quantity">'+icon('plus')+'</button></div><button class="primary" data-act="add">'+(index===null?'Add to order':'Save changes')+'</button></div>');drawQuantity();
}
function drawQuantity(){$('qty').textContent=editing.qty;modal.querySelector('[data-act=minus]').disabled=editing.qty===1;modal.querySelector('[data-act=plus]').disabled=editing.qty===99}
function setOption(k,i){
  const opts=editing.options;opts[k]=choices[k][i];
  if(k==='Style'){
    const animal=i===1;opts.Onions=animal?'Grilled onions':'No onions';opts.Pickles=animal?'Add pickles':'No pickles';opts.Spread=animal?'Extra spread':'Regular';
  }
  if(k==='Bun'&&i===1)opts.Lettuce='Regular';
  const y=modal.scrollTop;modal.querySelector('.dialog-content').innerHTML=drawFields();modal.querySelector('[data-key="'+k+'"][data-i="'+i+'"]').focus({preventScroll:true});modal.scrollTop=y;
}
function showCounter(){display('My order',current.map(r=>'<section class="display-item"><strong class="qty-label">'+r.qty+' ×</strong><div><h3>'+foodIcon(r.id)+itemFor(r.id).name+'</h3>'+detailList(r)+'</div></section>').join(''),'',true)}
function openSave(){
  display('Save order','<form id="save-form"><label for="order-name">Order name</label><input class="field" id="order-name" maxlength="60" placeholder="e.g. My usual" required autocomplete="off"><p class="saved-info">Saved in this browser on this device.</p><p id="save-error" class="form-error" role="alert"></p></form>','<div class="dialog-actions"><button class="primary" form="save-form" type="submit">'+icon('bookmark')+'Save order</button></div>');$('order-name').focus();
}
function showSaved(){
  display('Saved orders',saved.length?saved.map((s,i)=>'<div class="saved-row"><div><strong>'+escapeHTML(s.name)+'</strong><p>'+countText(total(s.rows))+'</p><button class="text-btn" data-act="delete-saved" data-i="'+i+'">Delete</button></div><button class="outline" data-act="load" data-i="'+i+'">Use order</button></div>').join(''):'<div class="empty"><span class="empty-art">'+icon('bookmark')+'</span><h3>No saved orders yet</h3><p>Build an order, then save it with a name.</p></div>');
}
function useSaved(i){current=structuredClone(saved[i].rows);modal.close();changeOrder();notify('Loaded '+saved[i].name)}
document.addEventListener('submit',e=>{
  if(e.target.id!=='save-form')return;e.preventDefault();const name=$('order-name').value.trim();
  if(!name){$('save-error').textContent='Enter a name for this order.';$('order-name').focus();return}
  if(saved.some(s=>s.name.toLocaleLowerCase()===name.toLocaleLowerCase())){$('save-error').textContent='You already have an order with this name. Choose another name.';return}
  const next=[{name,rows:structuredClone(current)},...saved];if(!setStorage(savedKey,next)){$('save-error').textContent='This browser could not save your order.';return}
  saved=next;modal.close();notify('Order saved as '+name);
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
  const {act,id,cat,key}=b.dataset, i=Number(b.dataset.i);
  switch(act){
    case 'filter':category=cat;drawMenu();$('filters').querySelector('[aria-pressed=true]').focus({preventScroll:true});break;
    case 'customize':customize(id);break;
    case 'edit':customize(current[i].id,i);break;
    case 'close':modal.close();break;
    case 'option':setOption(key,i);break;
    case 'plus':case 'minus':editing.qty+=act==='plus'?1:-1;drawQuantity();break;
    case 'add':{
      const {index,...row}=editing;
      if(index===null)current.push(row);else current[index]=row;
      modal.close();changeOrder();notify(index===null?itemFor(row.id).name+' added':'Order updated');break;
    }
    case 'remove':current.splice(i,1);changeOrder();notify('Item removed');break;
    case 'show':showCounter();break;
    case 'save':openSave();break;
    case 'qr':
      display('Scan to open Order Board', '<img class="site-qr" src="assets/site-qr.png" alt="QR code linking to the Order Board homepage">');
      break;
    case 'saved':showSaved();break;
    case 'load':if(current.length){pendingLoad=i;display('Use saved order?','<p>Replace your current order with <strong>'+escapeHTML(saved[i].name)+'</strong>?</p>','<div class="dialog-actions"><button class="outline" data-act="saved">Back</button><button class="primary" data-act="confirm-load">Use saved order</button></div>')}else useSaved(i);break;
    case 'confirm-load':useSaved(pendingLoad);break;
    case 'delete-saved':display('Delete saved order?','<p>Delete <strong>'+escapeHTML(saved[i].name)+'</strong> from this device?</p>','<div class="dialog-actions"><button class="outline" data-act="saved">Keep order</button><button class="primary" data-act="confirm-delete" data-i="'+i+'">Delete order</button></div>');break;
    case 'confirm-delete':{const next=saved.filter((_,n)=>n!==i);if(setStorage(savedKey,next)){saved=next;showSaved()}else display('Could not delete order','<p>Browser storage is unavailable.</p>');break}
    case 'jump':$('order').setAttribute('tabindex','-1');$('order').focus();$('order').scrollIntoView({block:'center'});break;
  }
});
document.querySelectorAll('[data-icon]').forEach(s=>s.innerHTML=icon(s.dataset.icon));
drawMenu();drawOrder();
