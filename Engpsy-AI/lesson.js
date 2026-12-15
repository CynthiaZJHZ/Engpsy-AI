let sceneInfo=null,labTimer;
const backTo=['','去掉凸起','换回色块','收紧判断标准','恢复全部提醒','再看一次','藏起标记','换回圆形','换回上北下南','恢复原样','换回广播','换回肯定句','换回得救人数','换成两个键','少记几个数字','再看系统判断'];
const changes=['','暂停键增加凸起','色块变成字','判定线向左移','只留两次有效提醒','金色星星短暂出现','T 已用金色标出','圆形变成点图','地图转为上南下北','棋子被打乱','切换成免提电话','换成否定句','换成损失说法','八个键','六位数字','异常指针标红'];
function glossary(obj,n,lab){
 const v=LABS[n-1],ix=obj.pages?obj.ch+9:+obj.id.slice(1)-1;
 const entries=obj.terms.map(([k,d],j)=>[k,everyday[ix][j],d,'simple'+ix+'x'+j]);
 if(!entries.some(e=>e[0]===v[6]||e[0].startsWith(v[6]+' ')))entries.unshift([v[6],v[7],'','word'+n]);
 const words=el('div','','labwords'),meaning=el('div','','meaning');meaning.hidden=true;
 words.append(el('small','点词看解释'));
 for(let [k,s,d,key] of entries){
 const b=button(k,()=>{
   silence();const same=b.getAttribute('aria-pressed')==='true';
   words.querySelectorAll('button').forEach(a=>a.setAttribute('aria-pressed','false'));meaning.replaceChildren();meaning.hidden=same;
   if(same){if(lab)lab.word='';say(lab?.revealed?v[5]:v[1],false,(lab?.revealed?'result':'open')+n);return}
   b.setAttribute('aria-pressed','true');if(lab)lab.word=k+'。'+s;
   say(s,false,key);gesture('nod');meaning.append(el('b',k+'　'),s);
   if(d){const more=el('details');more.append(el('summary','考试怎么说'),el('p',d));meaning.append(more)}
 },'concept');b.setAttribute('aria-pressed','false');words.append(b)
 }
 board.append(words,meaning)
}
function experiment(n,obj){
 const v=LABS[n-1],view=el('div','','demopic'),panel=el('div','','labtools'),result=el('div','','finding'),hint=el('small','','labhint');
 const lab=sceneInfo={n,condition:'初始画面',revealed:false,word:''};let t=0;
 $('title').textContent=v[0];say(v[1],false,'open'+n);
 const intro=el('div','','labintro');intro.append(el('b',v[2]),el('small',n===1?'设计案例':'改编演示'));
 function show(){
  lab.condition=t?changes[n]:'初始画面';view.innerHTML=labPicture(n,t,lab.revealed);
  change.textContent=t?backTo[n]:v[3];
  hint.textContent=({3:t?'线右边报有。现在击中 5 次，虚报 2 次。':'线右边报有。现在击中 3 次，虚报 1 次。',4:t?'响 2 次，2 次有用。':'响 10 次，2 次有用。',6:t?'第二排，第六个。':'字母 T 藏在哪儿？',13:'点一下亮着的键。',14:'先记住数字。遮住数字后再判断。',15:'绿色弧线内才算正常。'})[n]||'';
  if(n===13) {
   [...view.querySelectorAll('g')].forEach((g,i)=>{g.style.cursor='pointer';g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label','按键 '+(i+1));g.onclick=()=>{hint.textContent=i===(t?5:0)?'按对了。换一组键，再试试看。':'再看一眼，哪个键是金色的？'};g.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();g.onclick()}}})
  }
  if(n===14){
    let extra=button('遮住数字',()=>{view.querySelectorAll('g').forEach(g=>g.style.visibility='hidden');extra.remove();hint.textContent='丙比甲高吗？';for(let a of ['是','否'])hint.append(button(a,()=>{hint.textContent=(a==='否'?'答对了。':'再看顺序。')+'甲最高，丙最矮。刚才的数字是 '+(t?'428693':'42')+'。'}))});hint.append(extra)
  }
 }
 const change=button('',()=>{
  if(n===5){silence();say(v[1],false,'open5');lab.word='';board.querySelector('.meaning').hidden=true;board.querySelectorAll('.labwords button').forEach(a=>a.setAttribute('aria-pressed','false'));clearTimeout(labTimer);lab.revealed=false;result.hidden=true;see.textContent='揭晓结果';t=1;change.disabled=see.disabled=true;
   labTimer=setTimeout(()=>{t=2;show();change.disabled=see.disabled=false;lab.condition='刚数完，画面已遮住'},2600)
  }else t=1-t;
  show();gesture('wave')
 },'toggleLab');
 const see=button(n===1?'看看怎么改':'揭晓结果',()=>{
   lab.revealed=!lab.revealed;result.hidden=!lab.revealed;lab.word='';board.querySelector('.meaning').hidden=true;board.querySelectorAll('.labwords button').forEach(a=>a.setAttribute('aria-pressed','false'));
   if(lab.revealed&&n!==5)t=1;else if(n===5&&lab.revealed)t=2;
   see.textContent=lab.revealed?'收起结果':n===1?'看看怎么改':'揭晓结果';
   silence();show();say(lab.revealed?v[5]:v[1],false,(lab.revealed?'result':'open')+n);gesture('nod')
 },'blue revealLab');
 result.hidden=true;result.setAttribute('aria-live','polite');result.append(el('b',n===1?'设计思路　':'研究发现　'),v[4].replace(/。$/,'')+' ',el('span',experimentCite(n),'apa'),'。');
 if(n===5)see.disabled=true;
 panel.append(change,see);show();board.append(intro,view,hint,panel,result);if(trialsInfo[n])board.append(labEntry(n));glossary(obj,n,lab);showPrint(obj);
 if(n===10){let d=el('details'),slot=el('div');d.append(el('summary','换个例子　读课件时能不能同时听讲？'),slot);board.append(d);matrix(slot);d.ontoggle=()=>lab.matrix=d.open}
}
