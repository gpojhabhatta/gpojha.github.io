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
