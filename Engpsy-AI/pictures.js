function labPicture(n,t,reveal=false){
 const gold='#ffcf80',mint='#78ebda',blue='#aea3ff',light='#edeaff',red='#ff838d',dim='#bbb8db',shade='#212548';
 const repeat=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
 const group=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`;
 const box=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const path=(d,c,w=0,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const text=(x,y,s,c=light,z=18)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="middle">${s}</text>`;
 const star=(x,y,c)=>group(x,y,path('M0 -14L4 -5L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -5Z',c,1,c));
 const moon=(x,y)=>group(x,y,path('M6 -14A15 15 0 1 0 13 8A15 15 0 0 1 6 -14Z',gold,1,gold));
 let s='';
 switch(n){
 case 1:
 s=box(97,13,366,132,'#36406b',33)+box(100,12,360,125,shade,32)+repeat(2,i=>{
 let x=202+156*i;return dot(x,72,46,'#111126')+dot(x,68,40,'#68668e')+dot(x,64,39,'#bdb7e6')+(i&&t?box(x-14,44,10,40,'#473b79',4)+box(x+4,44,10,40,'#473b79',4):'')+text(x,129,i?'暂停':'继续',light)});
 break;
 case 2:
 s=repeat(4,i=>{let x=100+120*i,c=[red,'#69baff',mint,gold][i];return box(x-49,14,98,107,shade,16)+(t?text(x,90,'绿红黄蓝'[i],c,58):box(x-26,40,52,52,c,7))+text(x,149,reveal?'红蓝绿黄'[i]:String(i+1),reveal?c:dim,19)});
 break;
 case 3:{
 const a=t?228:333;let marks=[[197,241,302,351,393,448],[121,150,179,213,263,356]];
 s=box(a,32,504-a,89,'#193c4a')+text(58,59,'有信号',mint)+text(58,106,'无信号',gold)+text(a,22,'判定线',light)+path('M'+a+' 28V122',light,2)+text(286,148,'感觉到的信号从弱到强 →',dim);
 marks.forEach((row,i)=>row.forEach(x=>{s+=dot(x,52+i*48,9,i?gold:mint)}));break}
 case 4:
 s=repeat(10,i=>{let a=[2,8].includes(i);return group(59+i*49,60,(t&&!a?'':path('M-15 12H15Q10 7 10 -5Q9 -17 0 -18Q-9 -17 -10 -5Q-10 7 -15 12Z','none',0,a?gold:'#827fa4')+dot(0,17,4,a?gold:'#827fa4')+dot(0,-20,3,a?gold:'#827fa4'))+text(0,54,i+1,dim,15))})+text(280,144,'金色表示确实需要处理的消息',gold,17);break;
 case 5:
 if(!t&&!reveal)s=star(160,76,gold)+text(300,83,'数一数金色星星',light,25);
 else if(t===2&&!reveal)s=text(280,73,'你数到了几颗？',gold,24)+text(280,112,'还看到了其他形状吗？',light,19);
 else s=repeat(18,i=>star(50+i%6*90+Math.sin(i)*15,29+Math.floor(i/6)*49, [0,3,8,10,13].includes(i)?gold:blue))+moon(277,57);
 break;
 case 6:
 s=repeat(24,i=>{let x=71+i%8*60,y=32+Math.floor(i/8)*48;return group(x,y,(i===13&&t?dot(0,0,22,'#61523e'):'')+path(i===13?'M-12 -12H12M0 -12V12':'M-8 -12V12H10',i===13&&t?gold:light,5),i===13?0:90*(i*3%5))});break;
 case 7:
 if(!t)s=repeat(2,i=>dot(167+i*226,62,48*Math.sqrt([80,84][i]/80),i?mint:blue)+text(167+i*226,144,['甲','乙'][i]+(reveal?[' 80',' 84'][i]:'')));
 else s=repeat(5,i=>path('M'+(112+i*90)+' 20v98','#504973',1)+text(112+i*90,145,76+2*i,dim))+repeat(2,i=>text(64,48+i*54,'甲乙'[i])+path('M112 '+(42+i*54)+'h360','#66648d',1)+dot(292+i*180,42+i*54,11,i?mint:blue));break;
 case 8:
 s=box(68,7,424,146,'#282f50',18)+group(280,80,path('M-193 0H193 M0 -64V64','#4d577b',21)+path('M0 0H124M113 -9l11 9-11 9',gold,4),t?180:0)+dot(280,80,8,mint)+text(280,119,'你在这里',mint,17)+text(280,33,t?'南':'北',light,20)+text(t?146:414,54,'图书馆',gold,18)+text(280,149,t?'北':'南',light,17)+text(t?85:475,86,'东',light,18);break;
 case 9:{
 const pieces=t?[0,9,12,6,22,45,51,60,37,35,27,16,11,32,56,40]:[0,1,2,5,6,7,11,12,48,49,50,53,54,55,59,60];
 s=repeat(64,i=>box(55+i%8*18,8+Math.floor(i/8)*18,18,18,(i+Math.floor(i/8))%2?'#504e76':'#928db5',0))+pieces.map((v,i)=>group(64+v%8*18,17+Math.floor(v/8)*18,dot(0,-3,3.7,i<8?'#151427':'#ffedbe')+path('M-2 -1L-5 5H5L2 -1Z','none',0,i<8?'#151427':'#ffedbe'))).join('')+text(372,65,t?'棋子打乱以后':'有规律的摆法',gold,23)+text(372,102,'还是这 16 颗棋子',light,18);break}
 case 10:
 s=box(0,0,560,160,'url(#dusk)',0)+moon(51,32)+repeat(13,i=>dot((i*101+66)%530,12+i*31%45,1.4,'#d3ceff'))+path('M0 72L60 40 109 68 164 27 239 65 286 48 337 80 500 30 560 64V160H0Z','none',0,'#4d507d')+path('M0 70H560V160H0Z','none',0,'#202d51')+path('M153 70H192L326 160H22Z','none',0,'#171831')+path('M150 70L17 160M194 70L331 160','#afa9e5',2)+path('M172 75v6m0 10v10m0 16v21',gold,4)+path('M261 43V97','#9089bd',5)+box(242,7,38,64,'#110f27',10)+dot(261,25,11,red)+dot(261,51,9,'#37566a')+box(331,25,205,107,'#161833',16)+text(433,55,t?'免提通话':'收听广播',gold,20)+text(433,87,t?'“你周几交作业？”':'“今天有小雨。”',light,18)+text(433,116,t?'听懂，还要想怎么答':'听一听',mint,16);break;
 case 11:s=star(116,48,gold)+text(116,123,'+',mint,38)+text(338,88,t?'星星不在加号下面。':'星星在加号上面。',light,24);break;
 case 12:s=repeat(6,i=>group(83+i*79,57,dot(0,-17,12,(i<2)!==!!t?gold:'#626183')+box(-16,1,32,32,(i<2)!==!!t?gold:'#626183',12)))+text(280,131,t?'400 人未能得救':'200 人得救',gold,22);break;
 case 13:s=repeat(t?8:2,i=>group(280+(i-(t?3.5:.5))*61,69,box(-25,-23,50,54,'#554b84')+box(-25,-28,50,52,i===(t?5:0)?gold:'#363b68')+text(0,6,i+1,i===(t?5:0)?shade:light,24)))+text(280,132,'指出亮起的按键',light,18);break;
 case 14:s=repeat(t?6:2,i=>group(280+(i-(t?2.5:.5))*55,45,box(-22,-24,44,51,shade)+text(0,9,'428693'[i],gold,28)))+text(280,117,'甲比乙高，乙比丙高。丙比甲高吗？',light,21);break;
 case 15:s=repeat(3,i=>group(115+i*166,78,path('M-48 0A48 48 0 0 1 48 0','#4e507c',12)+path('M-42 -23A48 48 0 0 1 34 -34',mint,10)+path('M0 0L'+[-14,44,12][i]+' '+[-36,-8,-37][i],i===1&&t?red:gold,5)+dot(0,0,6,light)+text(0,34,t&&i===1?'仍报正常':'正常',t&&i===1?red:light)))+text(280,146,'绿色弧线表示正常范围',mint,16)
 }
 return '<svg class="labsvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 160" role="img" aria-label="'+LABS[n-1][9]+'"><defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#242553"/><stop offset="1" stop-color="#a573ac"/></linearGradient></defs>'+s+'</svg>'
}
