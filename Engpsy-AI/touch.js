function textPractice(){
 const box=panel('教材追问','以下十题由第四版第十、十一章的正文提问改写，供复习使用。先尝试口述，再展开提示。');
 textbook.forEach(([n,t,h,r],i)=>{
 const d=el('details');d.append(el('summary',String(i+1).padStart(2,'0')+'　'+t),el('p','同桌酱　'+h));
 const ans=el('details');ans.append(el('summary','对照思路'),el('p',r),el('small','(Wickens et al., 2013, p. '+n+')　英文 PDF 第 '+(n+23)+' 页'));
 d.append(ans,button('回到教材',()=>{openBook(n>=346?11:10,0);window.scrollTo(0,0)}));box.append(d)
 });return box
}
(()=>{
const stage=$('figure'),sky=$('stars');
for(let i=0;i<44;i++){
 let star=el('i','');star.style.cssText='left:'+(i*27.312%99)+'%;top:'+(i*42.301%97)+'%;animation-delay:-'+(i%7)+'.'+i+'s;';
 if(i%6===0)star.className='spark';sky.append(star)
}
const fine=matchMedia('(pointer:fine)');
function enjoy(kind){if(teacher.classList.contains('still'))return;gesture(kind);teacher.classList.add('glad');clearTimeout(enjoy.id);enjoy.id=setTimeout(()=>teacher.classList.remove('glad'),920)}
stage.onpointerenter=()=>enjoy('wave');stage.onclick=()=>{enjoy('wave');if(!state.still)stage.animate([{translate:'0'},{translate:'0 -10px',rotate:'-6deg'},{translate:'0',rotate:'0deg'}],{duration:580})};
let raf;
document.addEventListener('pointermove',e=>{
 if(!fine.matches||e.pointerType==='touch')return;
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
 const target=e.target.closest('button,a,select,summary,.reviewpanel,#matrix div,aside,section,#teacher,.msg,form');
 if(target){const rect=target.getBoundingClientRect();target.style.setProperty('--mx',e.clientX-rect.left+'px');target.style.setProperty('--my',e.clientY-rect.top+'px')}
 if(teacher.classList.contains('still')||$('exam').hidden===false)return;
 const r=stage.getBoundingClientRect(),dx=e.clientX-r.left-r.width*.5,dy=e.clientY-r.top-r.height*.43;
 const damp=(x,s)=>Math.tanh(x/s);
 $('gaze').style.transform='translate('+damp(dx,175)*6+'px,'+damp(dy,145)*4+'px)';
 $('head').style.rotate=damp(dx,190)*5+'deg';
 })
},{passive:true});
document.addEventListener('pointerover',e=>{const t=e.target.closest('#matrix div');if(!t)return;let m=t.parentNode;let idx=[...m.children].indexOf(t);[...m.children].forEach((x,i)=>x.classList.toggle('lit',i%3===idx%3||Math.floor(i/3)===Math.floor(idx/3)))});
document.addEventListener('pointerout',e=>{if(e.target.closest('#matrix div'))document.querySelectorAll('#matrix .lit').forEach(n=>n.classList.remove('lit'))});
document.addEventListener('click',e=>{
 if(state.still||!fine.matches||!e.clientX)return;
 for(let j=0;j<5;j++){let s=el('i','','tap');s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);
 let a=j*Math.PI*.4+.3;s.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'translate('+Math.cos(a)*29+'px,'+Math.sin(a)*29+'px) scale(.4)'}],{duration:440}).onfinish=()=>s.remove()}
},true);
if(!state.still)gesture('wave')
})();
