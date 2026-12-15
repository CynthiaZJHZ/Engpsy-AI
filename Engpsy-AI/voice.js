const localEnabled=location.origin==='http://127.0.0.1:8765'&&new URLSearchParams(location.search).get('voice')==='local';
const douEnabled=location.origin==='http://127.0.0.1:8766'&&location.search==='?voice=doubao';
let douToken='',engine=localEnabled?'local':'preset';
if(douEnabled){
 douToken=location.hash.slice(1);
 try{if(douToken)sessionStorage.setItem('xgj-session',douToken);else douToken=sessionStorage.getItem('xgj-session')||''}catch{}
 history.replaceState({},'',location.pathname+location.search);
}
function announceEngine(){
 $('explainVoice').textContent=({preset:'固定讲解使用离线配音。新回答由电脑朗读。可通过源码包中的豆包配音程序启用官方声音。',device:'所有内容均由下方选中的中文声音朗读。',local:'课堂和即时问答均使用本机合成。',dou:'点击朗读会将朗读文字发送给火山引擎，可能产生费用。请勿朗读个人信息。'})[engine]
}
async function douVoice(phrase,peer,id,begin,end,fail){
 const chunks=phrase.match(/[^。！？]{1,520}[。！？]?/g)||[];
 if(!chunks.length)return fail('没有可朗读的内容。');
 const aborter=localAbort=new AbortController();
 async function play(i){
  if(id!==spoken)return;
  if(i===chunks.length)return end();
  audioMessage('豆包正在准备声音…');
  try{
   let res=await fetch('/speech',{method:'POST',headers:{'Content-Type':'application/json','X-Session':douToken},body:JSON.stringify({text:chunks[i],peer}),signal:aborter.signal});
   if(!res.ok)throw Error();
   let blob=await res.blob();if(id!==spoken)return;
   releaseSegment();currentURL=URL.createObjectURL(blob);
   let a=player=new Audio(currentURL);a.playbackRate=speechRate;
   a.onplaying=()=>{if(id!==spoken)return;begin();audioMessage('豆包语音 · '+(peer?'同桌':'讲解'))};
   a.onended=()=>play(i+1);await a.play()
  }catch{fail('豆包朗读失败。请检查本机服务、语音权限和额度，或切回课堂配音。')}
 }
 play(0)
}

let localAbort=null,currentURL='';
function releaseSegment(){
 if(currentURL){URL.revokeObjectURL(currentURL);currentURL=''}
}
function voiceLocal(phrase,peer,id,begin,end,fail){
 const aborter=localAbort=new AbortController();
 const parts=(phrase.match(/[^。！？；，]{1,54}[。！？；，]?/g)||[]).filter(t=>/[A-Za-z0-9一-龥]/.test(t));
 const chunks=[];
 for(let t of parts){
  if(chunks.length&&chunks.at(-1).length+t.length<=48&&!/[。！？]$/.test(chunks.at(-1)))chunks[chunks.length-1]+=t;
  else chunks.push(t)
 }
 if(!chunks.length){fail('这段文字没有可朗读的内容。');return}
 async function fetchPart(text){
  try{const r=await fetch('/speech',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,peer}),signal:aborter.signal});
   if(!r.ok)return null;return await r.blob()
  }catch{return null}
 }
 let next=fetchPart(chunks[0]);
 async function playPart(i){
  if(id!==spoken)return;
  if(i===chunks.length){end();return}
  audioMessage('正在本机合成第 '+(i+1)+' · '+chunks.length+' 段…');
  let blob=await next;if(id!==spoken)return;
  if(!blob){fail('本机合成失败。请检查语音窗口，或在「声音」里改选设备音色。');return}
  if(i+1<chunks.length)next=fetchPart(chunks[i+1]);
  releaseSegment();currentURL=URL.createObjectURL(blob);
  const a=player=new Audio(currentURL);a.playbackRate=speechRate;a.preservesPitch=true;
  a.onplaying=()=>{if(id!==spoken)return;if(!i)begin();audioMessage('本机合成 · '+(peer?'同桌':'讲解')+'　'+(i+1)+' · '+chunks.length)};
  a.onended=()=>playPart(i+1);a.play().catch(()=>fail('浏览器未允许播放，请重试。'))
 }
 playPart(0)
}
// Pre-rendered teaching clips never send text over the network.
// Load only the audio group needed for this lesson. Also works from file URLs.
window.CLIPS=window.CLIPS||{};
const clipGroups={"B01":"B01","B01b":"B01","B01f":"B01","B01p":"B01","B01t0":"B01","B01t1":"B01","B02":"B01","B02b":"B01","B02f":"B01","B02p":"B01","B02t0":"B01","B02t1":"B01","B03":"B03","B03b":"B03","B03f":"B03","B03p":"B03","B03t0":"B03","B03t1":"B03","B04":"B03","B04b":"B03","B04f":"B03","B04p":"B03","B04t0":"B03","B04t1":"B03","B05":"B05","B05b":"B05","B05f":"B05","B05p":"B05","B05t0":"B05","B05t1":"B05","B06":"B05","B06b":"B05","B06f":"B05","B06p":"B05","B06t0":"B05","B06t1":"B05","B07":"B07","B07b":"B07","B07f":"B07","B07p":"B07","B07t0":"B07","B07t1":"B07","B08":"B07","B08b":"B07","B08f":"B07","B08p":"B07","B08t0":"B07","B08t1":"B07","B09":"B09","B09b":"B09","B09f":"B09","B09p":"B09","B09t0":"B09","B09t1":"B09","B10":"B09","B10b":"B09","B10f":"B09","B10p":"B09","B10t0":"B09","B10t1":"B09","B11":"B11","B11b":"B11","B11f":"B11","B11p":"B11","B11t0":"B11","B11t1":"B11","B12":"B11","B12b":"B11","B12f":"B11","B12p":"B11","B12t0":"B11","B12t1":"B11","CW01":"W01","CW02":"W01","CW03":"W03","CW04":"W03","CW05":"W05","CW06":"W05","CW07":"W07","CW08":"W07","CW09":"W09","CW10":"W09","JW01":"W01","JW02":"W01","JW03":"W03","JW04":"W03","JW05":"W05","JW06":"W05","JW07":"W07","JW08":"W07","JW09":"W09","JW10":"W09","MW01":"W01","MW02":"W01","MW03":"W03","MW04":"W03","MW05":"W05","MW06":"W05","MW07":"W07","MW08":"W07","MW09":"W09","MW10":"W09","W01":"W01","W01f":"W01","W01p":"W01","W01q":"W01","W01t0":"W01","W01t1":"W01","W01t2":"W01","W02":"W01","W02f":"W01","W02p":"W01","W02q":"W01","W02t0":"W01","W02t1":"W01","W02t2":"W01","W02t3":"W01","W02t4":"W01","W03":"W03","W03f":"W03","W03p":"W03","W03q":"W03","W03t0":"W03","W03t1":"W03","W03t2":"W03","W03t3":"W03","W04":"W03","W04f":"W03","W04p":"W03","W04q":"W03","W04t0":"W03","W04t1":"W03","W04t2":"W03","W04t3":"W03","W05":"W05","W05f":"W05","W05p":"W05","W05q":"W05","W05t0":"W05","W05t1":"W05","W05t2":"W05","W05t3":"W05","W06":"W05","W06f":"W05","W06p":"W05","W06q":"W05","W06t0":"W05","W06t1":"W05","W06t2":"W05","W06t3":"W05","W07":"W07","W07f":"W07","W07p":"W07","W07q":"W07","W07t0":"W07","W07t1":"W07","W07t2":"W07","W07t3":"W07","W08":"W07","W08f":"W07","W08p":"W07","W08q":"W07","W08t0":"W07","W08t1":"W07","W08t2":"W07","W08t3":"W07","W09":"W09","W09f":"W09","W09p":"W09","W09q":"W09","W09t0":"W09","W09t1":"W09","W09t2":"W09","W09t3":"W09","W10":"W09","W10f":"W09","W10p":"W09","W10q":"W09","W10t0":"W09","W10t1":"W09","W10t2":"W09","W10t3":"W09","W10t4":"W09","W10t5":"W09","later":"base","open1":"scene0","open10":"scene1","open11":"scene1","open12":"scene2","open13":"scene2","open14":"scene2","open15":"scene2","open2":"scene0","open3":"scene0","open4":"scene0","open5":"scene0","open6":"scene1","open7":"scene1","open8":"scene1","open9":"scene1","result1":"scene0","result10":"scene1","result11":"scene1","result12":"scene2","result13":"scene2","result14":"scene2","result15":"scene2","result2":"scene0","result3":"scene0","result4":"scene0","result5":"scene0","result6":"scene1","result7":"scene1","result8":"scene1","result9":"scene1","reviewp":"base","same":"base","simple0x0":"term0","simple0x1":"term0","simple0x2":"term0","simple10x0":"term2","simple10x1":"term2","simple11x0":"term2","simple11x1":"term2","simple12x0":"term3","simple12x1":"term3","simple13x0":"term3","simple13x1":"term3","simple14x0":"term3","simple14x1":"term3","simple15x0":"term3","simple15x1":"term3","simple16x0":"term4","simple16x1":"term4","simple17x0":"term4","simple17x1":"term4","simple18x0":"term4","simple18x1":"term4","simple19x0":"term4","simple19x1":"term4","simple1x0":"term0","simple1x1":"term0","simple1x2":"term0","simple1x3":"term0","simple1x4":"term0","simple20x0":"term5","simple20x1":"term5","simple21x0":"term5","simple21x1":"term5","simple2x0":"term0","simple2x1":"term0","simple2x2":"term0","simple2x3":"term0","simple3x0":"term0","simple3x1":"term0","simple3x2":"term0","simple3x3":"term0","simple4x0":"term1","simple4x1":"term1","simple4x2":"term1","simple4x3":"term1","simple5x0":"term1","simple5x1":"term1","simple5x2":"term1","simple5x3":"term1","simple6x0":"term1","simple6x1":"term1","simple6x2":"term1","simple6x3":"term1","simple7x0":"term1","simple7x1":"term1","simple7x2":"term1","simple7x3":"term1","simple8x0":"term2","simple8x1":"term2","simple8x2":"term2","simple8x3":"term2","simple9x0":"term2","simple9x1":"term2","simple9x2":"term2","simple9x3":"term2","simple9x4":"term2","simple9x5":"term2","waitp":"base","welcome":"base","welcomep":"base","word1":"scene0","word10":"scene1","word11":"scene1","word12":"scene2","word13":"scene2","word14":"scene2","word15":"scene2","word2":"scene0","word3":"scene0","word4":"scene0","word5":"scene0","word6":"scene1","word7":"scene1","word8":"scene1","word9":"scene1"};
const clipLoads=new Map();
function loadClipGroup(key){
 const name=clipGroups[key];
 if(window.CLIPS[key])return Promise.resolve();
 if(!name)return Promise.reject(new Error('未知配音'));
 if(!clipLoads.has(name)){
  clipLoads.set(name,new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   tag.src='audio/'+name+'.js';
   tag.onload=()=>{tag.remove();resolve()};
   tag.onerror=()=>{clipLoads.delete(name);tag.remove();reject(new Error('无法加载配音'))};
   document.head.append(tag);
  }))
 }
 return clipLoads.get(name);
}
let player=null,readingKey='',speechRate=1,voiceURI='',frameID=0;
function audioMessage(text){
 const area=$('sound').open?$('audioNote'):!$('exam').hidden&&$('examAudio')?$('examAudio'):$('voiceState');
 area.textContent=text
}
function silence(){
 spoken++;localAbort?.abort();localAbort=null;releaseSegment();active=false;readingKey='';
 if(player){player.pause();player.removeAttribute('src');player.load();player=null}
 if(syn?.speaking||syn?.pending)syn.cancel();
 cancelAnimationFrame(frameID);teacher.classList.remove('talk','synced');$('mouth').style.transform='';$('read').textContent='▷ 朗读讲解';
 if(c)motion();for(let id of ['audioNote','voiceState','examAudio'])if($(id))$(id).textContent='';
}
function speak(txt,key='',force=false,peer=false){
 if(active&&readingKey===(key||txt)&&!force){silence();return}
 silence();const id=spoken;active=true;readingKey=key||txt;$('read').textContent='■ 停止朗读';motion();
 const startVoice=()=>{if(spoken!==id)return;teacher.classList.add('talk');gesture('wave')};
 const end=()=>{if(spoken===id)silence()};
 const fail=msg=>{if(spoken!==id)return;silence();audioMessage(msg)};
 if(key&&TRACKS[key]){txt=TRACKS[key];peer=key.endsWith('p')}
 if(key&&TRACKS[key]&&(engine==='preset'||engine==='local')){
  const a=player=new Audio();a.playbackRate=speechRate;a.preservesPitch=true;
  a.onplaying=()=>{if(spoken!==id)return;startVoice();audioMessage('课堂配音 · '+(key.endsWith('p')?'同桌':'讲解')+'　'+speechRate+'×');
   const curve=window.MOUTHS?.[key];if(!curve||state.still)return;
   teacher.classList.add('synced');
   const lip=()=>{if(id!==spoken)return;let n=Number(curve[Math.floor(a.currentTime*24)]||0);$('mouth').style.transform='scaleY('+(state.still ? .28:.19+n*.1)+')';frameID=requestAnimationFrame(lip)};lip()
  };a.onended=end;
  audioMessage('正在加载课堂配音…');
  loadClipGroup(key).then(()=>{
    if(spoken!==id||player!==a)return;
    if(!window.CLIPS[key])throw new Error('未找到配音');
    a.src=window.CLIPS[key];return a.play()
  }).catch(()=>fail('未能播放这条配音，请重新点按朗读，或在声音设置中选择本机朗读。'));return
 }
 const phrase=txt.replace(/https?:\/\/\S+/g,'').replace(/[*_`#~>]/g,'').replace(/【出处】[\s\S]*/g,'').replace(/d[′']/g,'迪撇').replace(/7±2/g,'七加减二').replace(/\n+/g,'。').replace(/[。]{2,}/g,'。').trim();
 if(engine==='dou')return douVoice(phrase,peer,id,startVoice,end,fail);
 if(engine==='local'){voiceLocal(phrase,peer,id,startVoice,end,fail);return}
 const voices=chineseVoices();const v=voices.find(v=>v.voiceURI===voiceURI)||voices.find(v=>v.localService);
 if(!v){fail('未找到可用的本地中文音色。点击顶部「声音」选择问答音色，固定配音仍可播放。');return}
 const chunks=phrase.match(/[^。！？；]{1,105}[。！？；]?/g)||[];
 let n=0;audioMessage('问答朗读 · '+v.name);
 function read(){if(spoken!==id)return;if(n>=chunks.length){end();return}const u=new SpeechSynthesisUtterance(chunks[n++]);u.voice=v;u.lang=v.lang;u.rate=.99*speechRate;u.onstart=()=>{if(n===1)startVoice()};u.onend=()=>setTimeout(read,130);u.onerror=()=>fail('问答音色不可用，请换一种音色。');syn.speak(u)}
 read()
}
function chineseVoices(){const score=v=>/Natural|Neural|自然|神经|Premium|Enhanced|優質|高质量|增强/i.test(v.name)?2:/Tingting|Ting-Ting|Xiaoxiao|Xiaoyi|Yu-shu/i.test(v.name)?1:0;
 return (syn?.getVoices()||[]).filter(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|yue/i.test(v.lang)).sort((a,b)=>score(b)-score(a))}
function listVoices(){
 let sel=$('voiceSelect');sel.replaceChildren(new Option('自动优选本机中文音色',''));

 for(const v of chineseVoices())sel.add(new Option((v.localService?'本机 · ':'在线 · ')+v.name,v.voiceURI));
 sel.value=voiceURI;if(sel.selectedIndex<0)sel.selectedIndex=0;
}
function setupVoice(){
 try{speechRate=Math.max(.8,Math.min(1.3,Number(localStorage.getItem('xgj-rate'))||1));voiceURI=localStorage.getItem('xgj-voice')||''}catch{}
 if(localEnabled){$('voiceSelect').previousElementSibling.textContent='已开启本机合成。讲解和同桌的即时回答也用课堂音色。长回答分句生成，第一句需稍等片刻。也可以手动改用系统音色，在线音色可能会将朗读文字发给语音服务。';$('voices').textContent='♫ 本机配音'}
 const menu=$('engine');
 if(localEnabled)menu.add(new Option('本地模型朗读问答','local'));
 if(douEnabled){menu.add(new Option('豆包语音 · 联网','dou'));$('voices').textContent='♫ 豆包语音';engine='dou'}
 menu.value=engine;menu.onchange=()=>{silence();engine=menu.value;announceEngine()};announceEngine();
 $('speed').value=speechRate;$('speedValue').value=speechRate.toFixed(2)+'×';
 $('speed').oninput=()=>{speechRate=+$('speed').value;$('speedValue').value=speechRate.toFixed(2)+'×';if(player)player.playbackRate=speechRate;try{localStorage.setItem('xgj-rate',speechRate)}catch{}};
 $('voiceSelect').onchange=e=>{silence();voiceURI=e.target.value;try{localStorage.setItem('xgj-voice',voiceURI)}catch{}};
 $('voices').onclick=()=>{silence();listVoices();$('sound').showModal()};
 $('vt').onclick=()=>speak('','welcome',true);$('vp').onclick=()=>speak('','welcomep',true);$('vstop').onclick=silence;
 $('liveTest').onclick=()=>speak('我们先从一个熟悉的例子说起。你觉得，哪一步最容易出错？','',true);
 $('closeSound').onclick=()=>$('sound').close();$('sound').onclose=silence;syn?.addEventListener('voiceschanged',listVoices);
}
window.addEventListener('DOMContentLoaded',setupVoice)
