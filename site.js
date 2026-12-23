const get=id=>document.getElementById(id);
get('menu').onclick=()=>get('menu').setAttribute('aria-expanded',get('nav').classList.toggle('open'));
if(get('query')){
 const controls=['query','year','area'].map(get);
 const papers=[...document.querySelectorAll('.paper')];
 function update(){
  const [query,year,area]=controls.map(el=>el.value.trim().toLowerCase());
  let count=0;
  for(const row of papers){
   row.hidden=!!((year&&row.dataset.year!==year)||(area&&row.dataset.area!==area)||!row.textContent.toLowerCase().includes(query));
   if(!row.hidden) count++;
  }
  get('count').textContent=count?count+' of '+papers.length+' works':'No matches. Reset the filters or try another term.';
 }
 controls.forEach(el=>el.oninput=update);
 get('reset').onclick=()=>{controls.forEach(el=>el.value='');update()};
 window.addEventListener('pageshow',update);
 update();
}
if(get('next')){
 const figures=[...document.querySelectorAll('.gallery')];
 let current=0;
 function move(delta){
  current=(current+delta+figures.length)%figures.length;
  figures.forEach((f,i)=>f.hidden=i!==current);
  get('number').textContent=String(current+1).padStart(2,'0')+' / 05';
 }
 get('next').onclick=()=>move(1);
 get('prev').onclick=()=>move(-1);
}

const previousPage = document.referrer && new URL(document.referrer);
const siteRoot = new URL('.', location.href);
if (previousPage && previousPage.href.startsWith(siteRoot.href) && history.length > 1) {
  document.querySelectorAll('.back-link').forEach(link => {
    link.href = previousPage.href;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      history.back();
    });
  });
}

if(get('partners')){
 const list=get('partners'), items=Array.from(list.children);
 const normalize=text=>text.toLowerCase().replace(/[‐–-]/g,' ');
 const names=items.map(item=>({item,name:item.querySelector('summary span').firstChild.textContent,terms:normalize(item.textContent)}));
 function searchPeople(){
  const words=normalize(get('coauthor').value.trim()).split(/\s+/);
  let count=0;
  for(const {item,terms} of names){
   item.hidden=!words.every(word=>terms.includes(word));
   if(!item.hidden) count++;
  }
  get('total').textContent=count?count+' of '+items.length+' coauthor entries':'No matches. Try a different name, institution or keyword.';
 }
 get('coauthor').oninput=searchPeople;
 get('order').onchange=()=>{
  const sorted=get('order').value==='name'?[...names].sort((a,b)=>a.name.localeCompare(b.name)):names;
  list.replaceChildren(...sorted.map(entry=>entry.item));
 };
 window.addEventListener('pageshow',()=>{get('order').onchange();searchPeople()});
}
