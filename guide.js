const $=s=>document.querySelector(s);
const research='https://www.anthropic.com/research/';
const refs=[
 ['Anthropic · 智能体',research+'building-effective-agents'],
 ['OpenAI · Harness','https://openai.com/index/harness-engineering/'],
 ['Agent Skills 规范','https://agentskills.io/what-are-skills'],
 ['MCP 官方文档','https://modelcontextprotocol.io/docs/getting-started/intro'],
 ['Anthropic · 上下文',research+'effective-context-engineering-for-ai-agents'],
 ['Anthropic · 检索',research+'contextual-retrieval'],
 ['Anthropic · 评测',research+'demystifying-evals-for-ai-agents'],
 ['Anthropic · 长任务',research+'effective-harnesses-for-long-running-agents']
];
const categories=['全部','智能体','基础概念','工具与连接','知识与记忆','流程与评测'];
const palette=[
 ['#edf4ff','#b5cffb','#194edc'],['#ecf8ef','#acd8c2','#117855'],['#fff6dc','#efd18d','#a85a04'],
 ['#f5f0ff','#cebfef','#784abd'],['#ffefeb','#efbdb1','#b54327'],['#e9f8fa','#98d4da','#077789']
];
// Term, translation, category, short explanation, definition, analogy, worked example, source
const terms=[
 ['Agent','智能体',1,'能根据目标和反馈决定下一步的 AI。','你给出目标，它用模型判断下一步，调用工具，看完结果再调整。这个循环会持续到任务完成、需要你帮忙，或达到系统设定的上限。','像接单的快递员。你给他地址，遇到封路，他会看导航换条路。地址缺了门牌号，他会打电话问你。','你问“包裹怎么还没到？”它先查订单。若还没发货，就查仓库进度。若已发货，就调物流轨迹。订单号对不上时，它应该停下来请你核实。',0],
 ['Harness','智能体运行框架',1,'让模型能用工具、记进度、守规则的一套设施。','模型每次只生成一轮输出。外围程序把工具结果交回模型、保存任务状态，还能限制权限、检查结果。这套支撑智能体运行的机制常被称为 Harness，各团队划定的范围会有差异。','想象快递员的工作台。有扫码枪、派单系统、交班记录和需要主管签字的退款入口。换个快递员，这套设施仍然有用。','处理 100 笔延误订单时，每查完一笔就记下订单号。第 37 笔后断网，重启后从第 38 笔继续。即使模型想直接退款，程序也会拦下来等人确认。',1],
 ['Skill','技能包',1,'把一套做事方法打包，遇到同类任务就能复用。','按 Agent Skills 开放格式，一个技能是包含 SKILL.md 的文件夹。文件写明名称、适用场景和步骤，还可以附脚本、模板和参考资料。智能体识别到合适的任务后再读取详细指引。','像快递站的破损件处理手册，里面有拍照示例、登记步骤和回信模板。读过手册的人仍然需要系统权限才能办理赔付。','把“先核对签收日期、再查适用条款、最后按模板写回复”存为退货技能。下次遇到同类咨询就能复用。实际查订单仍要调用查询工具。',2],
 ['LLM','大语言模型',2,'读懂输入、生成文字，也能提出工具调用请求的模型。','LLM 是 Large Language Model 的缩写。它根据已有上下文，一步步预测接下来的内容。模型可以写出查询请求，查询本身要由外部程序执行。','像一位读过很多材料的写作者。给他一份物流记录，他能把行话改成通俗说明。不给记录，他就无从确认某个包裹的位置。','把“12 月 5 日 09:20 到达分拨中心”交给模型，它可以改写成“包裹已到中转站”。记录没写预计送达时间，就不该承诺明天到。',0],
 ['Prompt','提示词',2,'发给模型的任务说明，写清目标、限制和输出要求。','提示词可以提出问题，也可以指定要使用的材料、语气、格式和遇到例外时的做法。它能引导输出，涉及权限的限制还要由程序落实。','像给编辑的约稿单。只说“写篇文章”，编辑得猜读者是谁。加上“写给新手，限 100 字，保留原始数字”，结果更容易验收。','试着把“总结订单”改写为“根据下表按地区汇总已发货件数，取消单不计入。缺失地区单列，最后给出合计与排除的订单数。”',4],
 ['Tool','工具',3,'让 AI 能查询数据或执行具体操作的外部功能。','应用向模型说明有哪些可用功能、需要什么参数。模型提出调用请求，程序验证并执行，再把结果返回。一个工具通常负责一个明确动作。','像扫码枪。扫一次得到一条包裹记录，用哪条记录、接下来要联系谁，都需要操作者判断。','查询订单工具收到编号 A102，返回“已发货”和运单号。工具没有返回签收信息时，还得用运单号调用物流工具。',0],
 ['MCP','模型上下文协议',3,'让 AI 应用用统一方式连接外部工具和数据的协议。','MCP 是 Model Context Protocol。支持它的应用通过客户端连接服务器，按约定发现和调用工具，也能读取资源、获取提示模板。具体能访问什么取决于服务器和授权。','像标准插座。接口统一后，台灯和风扇都能接上。插座规定怎么连接，发光和送风则是电器各自的功能。','订单系统通过 MCP 服务器提供“查询订单”工具。两个兼容的 AI 应用都能按同一套协议调用它。只读账号依旧不能修改收货地址。',3],
 ['Context','上下文',4,'模型这一次回答时能看到的全部材料。','系统指令、当前问题、保留的对话、检索片段和工具结果，都可能进入上下文。模型能一次处理的内容有限，相关性与准确性很重要。','像桌面上摊开的资料。柜子里有一整年账本，你这次只摊开两周的表格，核对环比就方便得多。','用户追问“那上周呢？”如果当前上下文还包含“华东区已支付订单数”，模型就能补全问题。若这段历史已被移除，它应先确认统计范围。',4],
 ['Memory','记忆',4,'把有用信息保存下来，供之后的任务取回。','应用可将偏好、事实或进度写入持久存储，需要时再选取内容放进上下文。记忆是否跨会话保留、能否编辑，取决于具体产品。','像交班本。晚班同事能从中查到哪些包裹已经联系过。今天摊在面前的那一页，才是他眼下正在看的上下文。','你明确要求以后周报都按周一到周日统计。支持记忆的应用可以保存这条偏好，下周生成周报时取回。若这次指定自然月，应以本次要求为准。',7],
 ['RAG','检索增强生成',4,'先找相关资料，再让模型参考资料回答。','系统先从知识库中检索与问题相符的片段，再把片段随问题交给模型。检索漏掉例外条款、取到过期版本，都会影响答案。','像开卷考试。先翻目录找到相关章节，再根据课本作答。如果只翻到通用条款，可能漏掉下一页的例外。','顾客问“定制商品能退吗？”系统应同时查通用政策和定制品例外，核对生效日期并附上条款。缺少适用条款时，转人工确认。',5],
 ['Workflow','工作流',5,'事先排好步骤和分支，让任务按规则推进。','开发者提前规定各环节、顺序与分支条件。某一步可以使用模型，也可以嵌入一个自主决策的智能体。流程明确且重复性高的任务适合这样做。','像分拣流水线。每件包裹先称重，再扫码，超重的去人工台，其余按地区分拣。分支多也可以预先规定。','每周一读取报表，检查缺失值，计算环比，再让模型写摘要。若缺一整天的数据，流程就暂停并列出缺失日期。',0],
 ['Evals','评测',5,'用一组任务和评分标准，检验 AI 做得怎么样。','给系统一批有代表性的输入，检查结果或执行过程。能精确判断的项目用代码核验，语气和解释质量可用评分表并配合人工复核。','像快递站的抽检。除了正常包裹，还要抽查地址缺失、重复下单、破损件，看每一种情况有没有处理对。','准备 20 条模拟售后问题，其中 5 条缺少订单号。检查这 5 条是否都先追问、有没有编造状态。更换模型后重跑同一批，才能看出改动的影响。',6]
];
const drawings=[
 '<path d="M56 31V17"/><circle cx="56" cy="12" r="6" fill="#ffda51"/><rect x="13" y="44" width="91" height="26" rx="7" fill="#ffda51"/><rect x="21" y="27" width="75" height="60" rx="20"/><rect x="30" y="38" width="57" height="36" rx="14" fill="currentColor"/><path d="M45 50v8m27-8v8m-19 4q6 7 11 0" stroke="white"/>',
 '<path d="M17 26Q48 36 57 12Q77 34 99 24V60Q98 80 58 96Q17 82 17 60Z"/><path d="M25 36Q48 42 57 25Q71 41 91 34V60Q88 76 58 87Q25 75 25 60Z" fill="#b6e8cb"/><path d="m42 56 12 12 22-25" stroke-width="6" fill="none"/>',
 '<path d="M12 39 55 18l49 16-41 24Z" fill="#ffdc67"/><path d="M12 39v39l50 18V57Z"/><path d="m62 96 42-23V34L62 57Z" fill="#ffe59b"/><path d="M33 30 82 46v20l10-6V41L44 24Z"/><path d="m22 68 19 7m-19-14 9 3"/>',
 '<rect x="20" y="16" width="77" height="73" rx="9"/><rect x="32" y="28" width="53" height="49" rx="6"/><path d="M40 15V6m18 9V6m18 9V6M40 90v9m18-9v9m18-9v9M19 35H8m11 18H8m11 18H8m90-36h11M98 53h11M98 71h11"/><text x="43" y="62" font-size="27" stroke-width="1" fill="currentColor">AI</text>',
 '<path d="M18 20h80q6 0 6 6v46q0 6-6 6H55L28 94V78H18q-6 0-6-6V26q0-6 6-6Z"/><path d="m28 37 14 12-14 12m28-1h21" fill="none"/>',
 '<path d="M24 89Q15 82 25 72l33-32Q53 8 83 13L69 29 81 41 99 25Q102 54 73 56L39 90Q32 97 24 89Z"/><circle cx="32" cy="81" r="4"/>',
 '<path d="M40 36V13m34 23V13M57 75q0 26 33 20M23 34h68v13H23Zm7 13h53Q83 78 57 78T30 47Z"/>',
 '<path d="M17 24h79v65H17Z"/><path d="M25 15h79v66H25Z"/><path d="M39 32h48M39 47h36M39 61h43"/>',
 '<ellipse cx="58" cy="74" rx="38" ry="15"/><path d="M20 28v46q38 26 76 0V28Z"/><path d="M20 43q38 26 76 0M20 58q38 26 76 0"/><ellipse cx="58" cy="28" rx="38" ry="15"/>',
 '<rect x="16" y="15" width="64" height="73" rx="5"/><path d="M29 32h36M29 45h25M29 58h16M82 72l19 19" stroke-width="5"/><circle cx="71" cy="59" r="21"/>',
 '<path d="M28 33v40h62V33H28Z" fill="none"/><rect x="9" y="15" width="39" height="31" rx="6"/><rect x="69" y="56" width="39" height="31" rx="6"/><path d="m81 39 9 10 9-10M19 65l9-10 9 10" fill="none"/>',
 '<rect x="22" y="15" width="72" height="81" rx="7"/><rect x="42" y="9" width="32" height="14" rx="4" fill="#ffda51"/><path d="m34 42 6 6 11-13m-17 30 6 6 11-13m9-16h19M60 66h19" fill="none"/>'
];
const num=i=>String(i+1).padStart(2,'0');
const tint=i=>{let [bg,edge,tone]=palette[i%6];return '--bg:'+bg+';--edge:'+edge+';--tone:'+tone};
const sketch=i=>`<svg class="sketch" viewBox="0 0 118 106" aria-hidden="true" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.2" fill="#fffefa"><g transform="rotate(${i%2?9:-9} 59 53)">${drawings[i]}</g><path d="M93 9v14m-7-7h14M9 76v8m-4-4h8" stroke-width="2.6"/></svg>`;
let category=0, visible=[], current=-1;
function tabs(target,labels,active,action){
 const parent=$(target);
 parent.innerHTML=labels.map((label,i)=>`<button aria-pressed="${i===active}">${label}</button>`).join('');
 [...parent.children].forEach((b,i)=>b.onclick=()=>{
   for(const el of parent.children)el.setAttribute('aria-pressed',el===b);
   action(i);
 });
}
const query=$('#query'),grid=$('#grid'),dialog=$('dialog');
function render(){
 const q=query.value.trim().toLowerCase();
 visible=terms.map((t,i)=>i).filter(i=>(!category||terms[i][2]===category)&&terms[i].slice(0,7).join(' ').toLowerCase().includes(q));
 $('#count').textContent=visible.length;
 grid.innerHTML=visible.map(i=>{
 const [name,cn,,summary]=terms[i];
 return `<button class="card" data-term="${i}" style="${tint(i)}"><span class="num">NO. ${num(i)}</span>${sketch(i)}<strong>${name}</strong><span class="cn">${cn}</span><span class="summary">${summary}<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button>`
 }).join('')||'<div class="empty">没找到匹配的概念。 <button id="reset">清空筛选</button></div>';
 if($('#reset'))$('#reset').onclick=()=>{query.value='';$('#filters button').click();query.focus()};
}
tabs('#filters',categories,0,i=>{category=i;render()});
query.oninput=render;render();
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!dialog.open&&e.target!==query&&!e.metaKey&&!e.ctrlKey){e.preventDefault();query.focus();query.select();location.hash='concepts'}
});
function show(i){
 current=i;
 const [name,cn,cat,,definition,analogy,example,r]=terms[i], [source,url]=refs[r];
 $('#detail').style.cssText=tint(i);
 $('#detail').innerHTML=`<span class="num">NO. ${num(i)} · ${categories[cat]}</span><h2 id="term">${name} <span>${cn}</span></h2><p>${definition}</p>
 <aside><h3>打个比方</h3><p>${analogy}</p></aside>
 <h3>举个例子</h3><p>${example}</p>
 <div class="row"><a class="source" href="${url}" target="_blank" rel="noopener">${source} ↗</a><button class="button primary" data-term="${(i+1)%terms.length}">下一个概念 →</button></div>`;
 if(!dialog.open)dialog.showModal();
 $('.close').focus();dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-term]');if(b)show(+b.dataset.term);
 if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
});
$('#random').onclick=()=>{let i;do i=Math.floor(Math.random()*terms.length);while(i===current);show(i)};
const cases=[
 ['查订单','“我的包裹怎么还没到？”','顾客只给了订单号 A102。要回复得有用，先得弄清是仓库没出货，还是包裹卡在路上。',[
 [0,'先根据订单号查发货状态，再决定是联系仓库还是追踪物流。'],
 [5,'查询结果显示已发货，物流工具返回“周二到达分拨中心”，没有预计送达时间。'],
 [2,'按延误咨询手册，先说明最后一条记录，再列出未知信息和可选的跟进方式。'],
 [1,'工作台只开放查询和拟稿。若需要提交催单，必须等到顾客确认。']
 ],'包裹周二已到分拨中心，之后还没有更新。承运商暂未提供送达时间。需要我帮您提交催单吗？'],
 ['写周报','“本周订单涨了，销售额怎么反而降了？”','上周 100 单，销售额 10,000 元。本周 120 单，销售额 9,600 元。两周都只统计已支付订单。',[
 [4,'明确要按周比较订单量、销售额和客单价，区分能算出的变化与待查的原因。'],
 [10,'按固定顺序检查日期是否齐全、去掉重复订单，再按周汇总。'],
 [5,'用计算器求客单价。上周 10,000 ÷ 100 = 100 元，本周 9,600 ÷ 120 = 80 元。'],
 [11,'核对订单量乘客单价能否还原销售额，再检查摘要有没有把猜测写成事实。']
 ],'订单量增加 20%，客单价下降 20%，两者相乘后销售额下降 4%。若要判断是折扣还是商品结构影响了客单价，还需要分品类和促销数据。'],
 ['处理退货','“这件印了名字的 T 恤能退吗？”','假设店铺规则规定普通商品可在七天内申请退货，定制品另有条款。顾客签收两天，还没说明退货原因。',[
 [6,'客服应用通过 MCP 连接订单系统，用已授权的查询工具核对定制标记。'],
 [9,'同时检索通用政策和定制条款，发现印错名字与单纯改变主意适用不同流程。'],
 [0,'发现缺少决定性信息，先问顾客是印制有误、质量问题，还是想更换款式。'],
 [1,'生成回复草稿并附上适用条款，提交申请或退款要由有权限的人确认。']
 ],'这件衣服属于定制商品。请问是印制内容和订单不一致、衣服有质量问题，还是想换个款式？我会根据具体情况帮您查对应的办理方式。']
,['工程实录','任务做了一半，换个会话如何接着做？','Anthropic 在长时间编程实验中发现，新会话可能重复之前的工作，也可能看到部分功能已完成，就误以为整个项目都做好了。',[
 [1,'首次启动时，初始化智能体准备运行脚本、功能清单和进度文件，为后续会话留下起点。'],
 [8,'每次结束前，把已做的改动和仍有的问题写入进度文件，并用 Git 保存可追溯的版本。'],
 [7,'下一次启动时，读取最近的提交和进度，先运行基础检查，再选一个尚未完成的功能。'],
 [5,'编程智能体使用浏览器工具模拟用户操作，确认功能确实可用，再更新清单。']
 ],'模型的上下文有限。把进度保存在环境里，再用测试验证交接结果，就能让新会话有据可查。']
];
function scenario(i){
 let [,title,intro,steps,answer]=cases[i];
 $('#story').innerHTML=`<h3>${title}</h3><p>${i===3?'工程案例':'模拟场景'} · ${intro}</p><ol>${steps.map(([k,s],n)=>`<li><button class="inline" data-term="${k}">${num(n)}　${terms[k][0]} ↗</button><p>${s}</p></li>`).join('')}</ol><p class="result"><b>${i===3?'关键做法':'回复示例'}　</b>${answer}</p>${i===3?'<a class="source original" target="_blank" rel="noopener" href="'+refs[7][1]+'">阅读 Anthropic 工程原文 ↗</a>':''}`;
}
tabs('#scenarios',cases.map(c=>c[0]),0,scenario);scenario(0);
const questions=[
 ['包裹已经发货，AI 看完结果后决定改查物流轨迹。谁在判断下一步？',['Tool','Agent','Prompt'],1,'Agent 根据反馈选择下一步。Tool 负责执行其中的查询。'],
 ['想让不同助手都能照着同一套退货操作手册工作，最适合封装成什么？',['Skill','LLM','Memory'],0,'Skill 能把操作步骤、参考条款和回复模板放在一起复用。'],
 ['即使模型提出退款请求，系统也必须等人工确认才放行。这条硬性限制应放在哪里？',['Prompt 的第一行','Skill 的说明页','Harness 的权限检查'],2,'提示和说明可以引导行为。真正的放行决定应由执行环境的权限检查落实。'],
 ['两款 AI 应用希望用统一协议连接同一个订单服务，哪项最相关？',['RAG','MCP','Evals'],1,'MCP 约定连接和调用方式。订单服务本身提供具体工具。'],
 ['店铺每月更新政策，希望 AI 回答前先查现行条款。该用什么方法？',['RAG','固定旧版提示词','只读上次聊天'],0,'RAG 可以先检索资料再生成回答，还要确保知识库及时更新、条款适用。']
];
let step=0,score=0;
const test=$('#test');
function ask(){
 const [q,options,answer,why]=questions[step];
 test.innerHTML=`<span class="num" style="--tone:var(--blue)">${num(step)} / ${num(questions.length-1)}</span><h3>${q}</h3><div class="options">${options.map((s,i)=>`<button>${'ABC'[i]}.　${s}</button>`).join('')}</div><div id="feedback"></div>`;
 const buttons=[...test.querySelectorAll('button')];
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.disabled=true);buttons[answer].className='yes';
 if(i===answer)score++;else b.className='no';
 $('#feedback').innerHTML=`<p><b>${i===answer?'答对了！':'正确答案是 '+options[answer]+'。'}</b>${why}</p><button class="button primary">${step+1===questions.length?'查看成绩':'下一题 →'}</button>`;
 $('#feedback button').onclick=()=>{
 if(++step<questions.length)ask();else{
 test.innerHTML=`<h3>答对了 ${score} / ${questions.length} 题</h3><p>${score===questions.length?'全对！试试用自己的话讲一遍智能体怎样查订单。':'记住这三个分工。Agent 选下一步，Skill 提供方法，Harness 管理执行。'}</p><button class="button primary">再试一次</button>`;
 $('#test button').onclick=()=>{step=score=0;ask();$('#test button').focus()};
 }
 $('#test button').focus({preventScroll:true});$('#quiz').scrollIntoView();
 };
 $('#feedback button').focus({preventScroll:true});
 });
}
ask();
function nav(){
 let active='home';
 for(const s of document.querySelectorAll('main section'))if(s.getBoundingClientRect().top<=window.innerHeight*.32)active=s.id;
 if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)active='quiz';
 for(const a of document.querySelectorAll('nav a')){
 let on=a.hash==='#'+active;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
}
window.addEventListener('scroll',nav,{passive:true});nav();

// An illustrative trace. All order data and both outcomes stay in the page.
const walkthrough=[
 {name:'接到问题',roles:[0],headline:'先弄清包裹卡在哪儿',body:'Agent 像接待你的客服。它从问题里提取订单号 A102，准备先查发货状态。还没出库就问仓库，已经发货就追踪物流。',label:'顾客的目标',note:'想知道包裹进度，还没要求催单。'},
 {name:'查阅手册',roles:[2,0],path:'across',headline:'找出适用的处理步骤',body:'Agent 打开“物流延误”Skill，像客服翻开操作手册。里面写着查询顺序、什么时候可以建议催单，以及回复时要交代哪些信息。',label:'示例店铺规则',note:'已发货且物流超过 48 小时未更新，可以询问顾客是否需要催单。'},
 {name:'查询订单',roles:[1,6,5],path:'down both',headline:'用订单号换回运单号',body:'Harness 像客服工作台，先核对账号能否查看 A102。MCP 像双方约好的问答格式。工作台用它发出请求，服务器调用查订单工具，再按约定传回结果。',label:'订单工具返回',note:'A102 已发货，运单号为 SF8102。'},
 {name:'追踪物流',roles:[0,6,5],path:'down both',headline:'用上一步的结果接着查',body:'Agent 看到“已发货”，便选用物流工具。工作台通过同一套 MCP 协议传入 SF8102。工具查到最后一条记录，Agent 对照手册发现已超过 48 小时。',label:'物流工具返回',note:'周二 09:00 到达分拨中心。现在是周四 13:00，已过 52 小时，暂无预计送达时间。'},
 {name:'等待确认',roles:[0,1],headline:'查进度和发催单要分开',body:'Agent 可以建议催单。Harness 在执行前检查顾客是否授权，没收到确认就暂停。现在由你来扮演顾客。',label:'客服询问',note:'包裹在分拨中心已经 52 小时没有更新，暂时无法确定送达时间。要帮您提交催单吗？'},
 {name:'提交成功',roles:[1,6,5,0],path:'down both',headline:'收到回执，再向顾客报结果',body:'顾客同意后，Harness 放行这次请求。工作台通过 MCP 调用催单工具，取回工单号。Agent 据此回复顾客，送达时间仍然未知。',label:'客服回复',note:'已为订单 A102 提交催单，工单号 CS-208。您可以用这个编号查询处理进度。'},
 {name:'仅查询',roles:[1,0],headline:'尊重选择，停在查询这一步',body:'顾客没有授权提交，Harness 不放行写入请求。Agent 用刚才查到的物流记录回复，催单工具没有被调用。',label:'客服回复',note:'好的，这次只查询进度。包裹最后一次更新是周二 09:00 到达分拨中心，没有新建催单。'}
];
const roles={0:'决定下一步',1:'管权限、记进度',2:'提供操作手册',5:'执行查询和催单',6:'约定怎样连接'};
const mapButtons=document.querySelectorAll('.diagram button');
for(const button of mapButtons){
 const k=+button.dataset.term;
 button.style.cssText=tint(k);
 button.innerHTML=sketch(k)+'<span><b>'+terms[k][0]+'</b> '+roles[k]+'</span>';
}
function walk(index,focus=false){
 const scene=walkthrough[index],last=index>=5,position=Math.min(index,5);
 $('#phase').textContent=num(position)+' / 06　'+scene.name;
 $('#track').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<=position?'filled':'')+'"></i>').join('');
 for(const b of mapButtons)b.classList.toggle('lit',scene.roles.includes(+b.dataset.term));
 $('.frame').classList.toggle('lit',scene.roles.includes(1));
 for(const edge of document.querySelectorAll('.flow'))edge.classList.toggle('lit',!!scene.path?.split(' ').some(c=>edge.classList.contains(c)));
 $('#explain').innerHTML=`<h3 tabindex="-1">${scene.headline}</h3><p>${scene.body}</p><div class="response"><b>${scene.label}</b><p>${scene.note}</p></div>`;
 const action=(to,label,primary=false)=>`<button data-step="${to}" class="button${primary?' primary':''}">${label}</button>`;
 $('#walk-actions').innerHTML=index===4?'<button data-step="3" class="back">← 上一步</button>'+action(6,'只查进度')+action(5,'确认催单',true):
 last?action(4,'换个选择')+action(0,'重新体验 ↺',true):
 (index?action(index-1,'上一步'):'')+action(index+1,index?'下一步 →':'开始演示 →',true);
 if(focus){
   $('#explain h3').focus({preventScroll:true});
   const map=$('.walkthrough');
   const panel=map.offsetHeight+24<=innerHeight-$('header').offsetHeight?map:$('.walk-panel');
   if(panel.getBoundingClientRect().bottom>innerHeight||panel.getBoundingClientRect().top<$('header').offsetHeight)panel.scrollIntoView({block:'nearest'});
 }
}
$('#walk-actions').onclick=e=>{
 const b=e.target.closest('button');if(b)walk(Number(b.dataset.step),true);
};
walk(0);
