// Anonymous study flow, independent from server-side model evaluation.
const US={
 tag:'heartcraft-s1',
 tasks:[
  '请找到第九周工作记忆的教材原句。记下书名和正文页码。',
  '请做完第六周的视觉搜索练习。用你自己的结果比较两种搜索，并说出一项不能据此推断的结论。',
  '从考前复习进入第十周。完成一道题，查看解析后，从解析回到本周讲解。记下对应的 PPT 周次或页码。'
 ],
 prompts:['写下书名和书内页码。','你的两种搜索表现怎样？有什么限制？','你在解析或课堂中看到的 PPT 出处是什么？'],
 sus:['我愿意经常使用这个系统。','我觉得这个系统有些地方过于复杂。','我觉得这个系统容易使用。','我觉得需要技术人员帮助才能使用这个系统。','我觉得系统里的各项功能配合得很好。','我觉得系统里有太多不一致的地方。','我觉得大多数人能很快学会使用这个系统。','我觉得这个系统用起来很麻烦。','使用这个系统时，我很有信心。','开始使用这个系统前，我需要先学很多东西。'],
 trust:'我愿意参考这位学习伙伴的回答来复习工程心理学。',
 states:['独立完成','求助后完成','未完成'],
 score(a){if(a.length!==10||!a.every(x=>Number.isInteger(x)&&x>=1&&x<=5))throw Error('请完成全部十道 SUS 题。');return a.reduce((s,x,i)=>s+(i%2?5-x:x-1),0)*2.5},
 save(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
};
