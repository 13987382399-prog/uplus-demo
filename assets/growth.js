const GS={src:'全部',lead:0,say:0,tpl:0,mods:[true,true,true,false],houndTick:0,houndRunning:true};
const growthSources=['全部','企业号私信','直播公屏','官方留资','AI 搜索','老客转介'];
const houndSignals=[
 ['企业号私信','收到“六座 / 试驾”咨询','企业号私信','A 强意向'],
 ['自有直播公屏','命中“首付 / 现车”主动询问','直播公屏','A 强意向'],
 ['AI 搜索引用','识别昆明六座 SUV 对比需求','公开搜索','B 中意向'],
 ['官方留资表单','收到置换 + 试驾预约','自有入口','A 强意向']
];
const houndFeed=[
 ['09:42','企业号评论','昆明六座 SUV 预算 20 万怎么选？','A 强意向'],
 ['09:39','直播公屏','H6 六座周末能试驾吗？','A 强意向'],
 ['09:35','AI 搜索引用','昆明新能源 SUV 置换价格对比','B 中意向'],
 ['09:31','企业号私信','想看七座空间，先发配置表','B 中意向'],
 ['09:26','官方留资','周六带家人到店试坐','A 强意向']
];
const growthLeads=[
['1128-0731',1,'今天 09:12','问 H6 六座有没有现车、周末能不能试驾','A','已邀约','周六 10:00 到店 · 张明','连问三轮价格，主动确认试驾排期','家庭人数｜置换预算｜已看品牌','周六上午给您留一台六座试驾，回来一起核对置换价。'],
['1128-0714',2,'今天 08:47','在直播公屏问分期首付最低多少','B','待邀约','今日 18:00 前回私信','主要询问首付门槛','预算｜贷款期限｜车型','您方便的话，我们到店对照两档首付和月供。'],
['1128-0702',3,'今天 08:15','留资：置换老车，想看七座','A','已到店','已并入本批到店 120 人','置换和七座需求均已明确','旧车年款｜七座用途｜估值预期','您到店后可先看七座空间，再安排旧车估值。'],
['1127-0688',4,'昨天 21:30','搜索昆明六座 SUV，被引用后进线','B','待邀约','明天上午首通电话','在比较本地六座车型和门店','预算｜意向车型｜到店距离','我先发两款配置，您选一款，我们预约实车体验。'],
['1127-0675',1,'昨天 19:04','问能不能上公司户、走公对公','A','已邀约','周三 14:00 到店 · 李静','重点核实企业购车流程','公司抬头｜付款方式｜交付周期','周三带上公司购车资料，我们先核对付款和开票流程。'],
['1127-0651',1,'昨天 16:20','问完价格未回复，已超 24 小时','C','超时未跟','今日必须回访 · 已逾期 1 天','预算未确认，报价后无反馈','目标版本｜总预算｜方便联系时间','您上次问的版本我整理成了清单，方便时可以一起核对。'],
['1126-0640',3,'前天 11:08','留资：周末带家人来看车，同行 4 人','B','已到店','已并入本批到店 · 家庭客','全家共同体验，关注乘坐空间','同行人员｜儿童座椅｜体验时段','欢迎全家一起试坐，我们提前准备儿童座椅接口演示。'],
['1126-0622',5,'前天 09:40','老客户转介同事，问同款优惠','A','已邀约','周五 15:00 到店 · 王强','转介客户想核对同款权益','具体版本｜转介人｜权益需求','周五我准备同款配置和当前权益，您可以逐项对照。']
];
const growthSpeech=[['先确认配置','您看到的是哪个版本？我们把年款和权益包逐项对一下。'],['核实置换权益','我先把旧车估价和适用补贴核实，再给您完整落地价。'],['约到店核价','周六来 20 分钟，我准备一份落地价清单供您比较。']];
const growthTemplates=[['提车实拍','交付仪式 15 秒 → 车主一句话 8 秒 → 车型亮点 12 秒','35 秒','通过','避免最低价承诺，注明官方指导价。'],['试驾沉浸','上车第一视角 12 秒 → 第三排实测 10 秒 → 销售口播 8 秒','30 秒','待审','标注封闭场地及专业陪同。'],['同价位对比','三车同框 10 秒 → 差价拆解 15 秒 → 预约引导 5 秒','30 秒','通过','只做参数并列，避免贬损竞品。']];
const growthModules=[['旁路归因接入',24,'摄像头与老系统报表'],['线索承接 + AI 首聊',12,'自有入口承接与分级'],['销售提词 + 合规留痕',18,'异议回复及接待节点'],['内容 AI 员工',15,'脚本模板及审核']];
function renderGrowth(){
 const btn=(label,key,value,on=false)=>`<button type="button" class="btn ${on?'gs-on':''}" data-gs="${key}" data-value="${value}" aria-pressed="${on}">${label}</button>`;
 const lead=growthLeads[GS.lead], speech=growthSpeech[GS.say], tpl=growthTemplates[GS.tpl];
 const houndSignal=houndSignals[GS.houndTick%houndSignals.length];
 const houndProgress=GS.houndRunning?62+(GS.houndTick%4)*9:18;
 const houndRows=[0,1,2].map((_,i)=>houndFeed[(GS.houndTick+i)%houndFeed.length]);
 const houndIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-label="正面猎豹"><path d="M5.5 8C1.5 4 5 1.5 8 5M18.5 8C22.5 4 19 1.5 16 5M5 10c0-4 3-5.5 7-5.5s7 1.5 7 5.5v3c0 4-4 7-7 7s-7-3-7-7Z"/><path d="m8 10 1 .5M16 10l-1 .5M8.5 11l-1 4M15.5 11l1 4M10.5 14h3L12 15.5Zm1.5 1.5v1M9.5 17l2.5-.5 2.5.5"/><path d="M9 7.5h.01M15 7.5h.01M12 9h.01M6.8 12.8h.01M17.2 12.8h.01" stroke-width="2"/></svg>';
 const phoneIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-label="手机"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 5h4M11 19h2"/></svg>';
 const annual=growthModules.reduce((sum,item,i)=>sum+(GS.mods[i]?item[1]:0),0)/10;
 const chain=[['线上曝光','4,120 次','短内容 · 公屏 · AI 搜索'],['线索承接','86 条','私信 · 留资 · 公屏留言'],['AI 首聊分级','71 条','A / B / C'],['邀约到店','19 人','到店率 22.1%'],['U⁺ 批次归因','19 / 120','与展厅经营诊断同一批'],['销售接住','24 单','提词 · 留痕 · 出片']];
 return `<div class="view gs-page">
 <section class="gs-hound-hero">
 <div class="gs-hound-head"><div class="gs-hound-brand"><span class="gs-hound-mark">${houndIcon}</span><div><h3>获客官 · 猎猎</h3></div></div><div class="gs-hound-head-actions"><span class="gs-hound-status ${GS.houndRunning?'on':''}"><i></i>${GS.houndRunning?'正在值守':'已暂停'}</span>${btn(GS.houndRunning?'暂停值守':'继续值守','hound',GS.houndRunning?'pause':'start')}</div></div>
  <div class="gs-hound-layout">
   <div class="gs-hound-scan"><div class="gs-hound-scan-visual"><span class="gs-hound-ring r1"></span><span class="gs-hound-ring r2"></span><span class="gs-hound-pulse"></span>${phoneIcon}</div><div class="gs-hound-scan-copy"><span>当前承接入口</span><strong id="houndScanSource">${houndSignal[0]}</strong><b id="houndScanDetail">${houndSignal[1]}</b><div class="gs-hound-progress"><i id="houndScanProgress" style="width:${houndProgress}%"></i></div><small id="houndScanMeta">${houndSignal[2]} · 仅处理公开内容</small></div></div>
   <div class="gs-hound-metrics"><div><span>本轮承接</span><strong id="houndLiveTotal">${12+GS.houndTick} <em>条</em></strong><small>公开入口命中</small></div><div class="a"><span>A 级强意向</span><strong id="houndLiveA">${4+(GS.houndTick>1?1:0)} <em>人</em></strong><small>优先联系</small></div><div><span>已首聊</span><strong id="houndLiveSay">${6+GS.houndTick} <em>条</em></strong><small>首响 ≤ 60 秒</small></div><div class="w"><span>已邀约</span><strong id="houndLiveInvite">${3+Math.min(GS.houndTick,2)} <em>人</em></strong><small>等待销售接住</small></div></div>
   <div class="gs-hound-feed"><div class="gs-hound-feed-head"><strong>最近命中</strong><span>动态更新</span></div><div id="houndFeedList">${houndRows.map(row=>`<div class="gs-hound-feed-row"><time>${row[0]}</time><span>${row[1]}</span><b>${row[2]}</b><i class="${row[3].startsWith('A')?'a':''}">${row[3]}</i></div>`).join('')}</div><button type="button" class="gs-hound-link" data-gs="src" data-value="0">进入线索池 <span>→</span></button></div>
  </div>
 </section>
 <section class="gs-card"><h3>从线上曝光到成交</h3><div class="gs-chain">${chain.map(([n,v,d],i)=>`<div class="${i===4?'gs-on':''}"><span>${String(i+1).padStart(2,'0')} · ${n}</span><strong>${v}</strong><span>${d}</span></div>`).join('')}</div></section>
 <div class="gs-columns"><section class="gs-card"><h3>线索池 · 承接与分级 <span>AI 首聊率 82.6%</span></h3>
 <p>只承接自己的公开入口：企业号私信、直播公屏留言、官方留资表单、AI 搜索引用、老客转介。不抓取他人直播间观众，不做批量私信</p>
 <div class="gs-kpis">${[['本周新增','86 条','上周 61 条 · +41%'],['已首聊','71 条','平均首响 38 秒'],['已邀约','34 人','邀约率 39.5%'],['实际到店','19 人','本批占比 15.8%']].map(([n,v,d])=>`<div><span>${n}</span><strong>${v}</strong><span>${d}</span></div>`).join('')}</div>
 <div class="gs-tabs">${growthSources.map((s,i)=>btn(s+' '+growthLeads.filter(l=>!i||l[1]===i).length,'src',i,s===GS.src)).join('')}</div>
 <div class="gs-table"><table><thead><tr>${['线索号','来源','时间','首聊摘要','意向','邀约','下一步'].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${growthLeads.map((l,i)=>GS.src==='全部'||GS.src===growthSources[l[1]]?`<tr class="${i===GS.lead?'gs-on':''}" data-gs="lead" data-value="${i}"><td><button type="button" class="gs-row">L-${l[0]}</button></td><td>${growthSources[l[1]]}</td><td>${l[2]}</td><td>${l[3]}</td><td>${l[4]}</td><td class="${i===5?'gs-risk':''}">${l[5]}</td><td>${l[6]}</td></tr>`:'').join('')}</tbody></table></div>
 <div class="gs-detail"><h4>L-${lead[0]} · ${lead[5]}</h4><p><b>首聊摘要</b>　${lead[7]}</p><p><b>首通核实</b>　${lead[8]}</p><p class="gs-notice"><b>邀约话术</b>　${lead[9]}</p></div></section>
 <section class="gs-card"><h3>销售接住</h3><div class="gs-call"><h4>通话提词 <span>建议 ${GS.say+1}/3</span></h4><p>通话回放 · 09:41 · L-1128-0731 · 已告知录音</p><p>客户说「这个价我在网上看到便宜两万。」</p><p><b>${speech[0]}</b>　${speech[1]}</p>${btn('换下一句','say',0)}</div>
 <h4>合规留痕 <span class="gs-risk">1 项待补</span></h4><ul class="gs-checks"><li>到店接待登记 · 09:32 已留档</li><li>试驾签署及开始 · 09:58 · 12 分钟</li><li class="gs-risk">报价单留档 · 已超 2 小时</li><li>3 日回访 · 11-30 到期</li></ul>
 <h4>短视频模板</h4><div class="gs-tabs">${growthTemplates.map((t,i)=>btn(t[0],'tpl',i,i===GS.tpl)).join('')}</div><p>${tpl[1]}</p><p><b>${tpl[2]} · ${tpl[3]}</b></p><p class="gs-notice">${tpl[4]}</p></section></div>
 <section class="gs-card"><h3>按模块接入 <span>模拟测算 · 非对外报价</span></h3><div class="gs-kpis">${growthModules.map(([n,v,d],i)=>`<label class="${GS.mods[i]?'gs-on':''}"><input type="checkbox" data-gs="mod" data-value="${i}" ${GS.mods[i]?'checked':''}> ${n}<strong>${(v/10).toFixed(1)} 万元/年</strong><span>${d}</span></label>`).join('')}</div>
 <p class="gs-result ${GS.mods.every(Boolean)?'gs-gold':''}"><b>合计 ${annual.toFixed(1)} 万元/年 · 已选 ${GS.mods.filter(Boolean).length} 个模块</b>${annual?' ｜约为访谈所述 40 万元/年下限的 1/'+(40/annual).toFixed(1):''} ｜先试行 90 天，按记录验收</p><p>线索归门店，账号由门店持有。访谈中的单店 40–60 万元/年为受访者口径。</p></section>
 <section class="gs-card"><h3>甲方诉求与对应能力 <span>访谈口径 · 非改题</span></h3><div class="gs-table"><table><thead><tr><th>甲方诉求</th><th>我们的做法</th><th>对应板块</th></tr></thead><tbody>${[['老系统全打通等于重建','导出报表，必要时接中间库','按模块接入'],['单店承担不起整套费用','按模块测算，单店试行','按模块接入'],['复制优秀销售能力','按价格等异议检索参考话术','通话提词'],['销售合规化、标准化','跟踪接待、试驾、报价、回访','合规留痕'],['渠道有限，销售拍摄质量不一','承接自有入口，提供分镜和审核要求','线索池与短视频模板'],['优先解决销售问题','从渠道到到店，再到销售跟进','业务主线']].map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div></section></div>`;
}
function installGrowth(){
 const reference=document.querySelector('[data-route="sales"]');
 if(reference){
  const button=reference.cloneNode(false);
  button.dataset.route='growth';
  button.classList.remove('active');
  button.innerHTML='<span class="ico"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.6 4.8h16.8l-6.5 7.6v6.4l-3.8 1.9v-8.3L3.6 4.8z"/></svg></span><span class="tx">获客与销售</span>';
  reference.before(button);
 }
 document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="assets/growth.css">');
 document.addEventListener('click',event=>{
  const link=event.target.closest('[data-gs-route]');
  if(link){event.preventDefault();document.querySelector('[data-route="'+link.dataset.gsRoute+'"]')?.click();return;}
  const target=event.target.closest('[data-gs]');
  if(!target||state.route!=='growth')return;
  const index=Number(target.dataset.value);
  const key=target.dataset.gs;
  if(key==='hound'){GS.houndRunning=target.dataset.value==='start';app.innerHTML=renderGrowth();return;}
  if(key==='src'){GS.src=growthSources[index];GS.lead=growthLeads.findIndex(l=>!index||l[1]===index);}
  if(key==='lead')GS.lead=index;
  if(key==='say')GS.say=(GS.say+1)%growthSpeech.length;
  if(key==='tpl')GS.tpl=index;
  if(key==='mod')GS.mods[index]=target.checked;
  const top=window.scrollY;
  app.innerHTML=renderGrowth();
  window.scrollTo(0,top);
  const replacement=app.querySelector('[data-gs="'+key+'"][data-value="'+index+'"]');
  (replacement?.querySelector('button')||replacement)?.focus({preventScroll:true});
 });
 const refreshHoundDemo=()=>{
  if(!GS.houndRunning||state.route!=='growth')return;
  GS.houndTick=(GS.houndTick+1)%houndSignals.length;
  const signal=houndSignals[GS.houndTick], total=document.getElementById('houndLiveTotal'), a=document.getElementById('houndLiveA'), say=document.getElementById('houndLiveSay'), invite=document.getElementById('houndLiveInvite'), source=document.getElementById('houndScanSource'), detail=document.getElementById('houndScanDetail'), meta=document.getElementById('houndScanMeta'), progress=document.getElementById('houndScanProgress'), feed=document.getElementById('houndFeedList');
  if(!source||!feed)return;
  source.textContent=signal[0];detail.textContent=signal[1];meta.textContent=signal[2]+' · 仅处理公开内容';progress.style.width=(62+(GS.houndTick%4)*9)+'%';total.innerHTML=(12+GS.houndTick)+' <em>条</em>';a.innerHTML=(4+(GS.houndTick>1?1:0))+' <em>人</em>';say.innerHTML=(6+GS.houndTick)+' <em>条</em>';invite.innerHTML=(3+Math.min(GS.houndTick,2))+' <em>人</em>';feed.innerHTML=[0,1,2].map((_,i)=>{const row=houndFeed[(GS.houndTick+i)%houndFeed.length];return `<div class="gs-hound-feed-row"><time>${row[0]}</time><span>${row[1]}</span><b>${row[2]}</b><i class="${row[3].startsWith('A')?'a':''}">${row[3]}</i></div>`}).join('');
 };
 if(!window.__uPlusHoundTimer)window.__uPlusHoundTimer=setInterval(refreshHoundDemo,1800);
}
