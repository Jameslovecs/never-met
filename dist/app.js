import { stories, findStory, validPath } from './stories.js';
import { art, logo } from './art.js';
const $ = s => document.querySelector(s);
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'never-met-v1';
let storageOK = true;
let raw = {};
try { raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { storageOK = false; }
const state = { saved: Array.isArray(raw.saved) ? raw.saved.filter(id => findStory(id)) : [], progress: {}, notes: {}, endings: {}, theme: raw.theme === 'light' ? 'light' : 'dark', size: [18,20,23].includes(raw.size) ? raw.size : 20, last: findStory(raw.last) ? raw.last : null };
for (const s of stories) {
  if (raw.progress?.[s.id]) state.progress[s.id] = validPath(s, raw.progress[s.id]);
  if (typeof raw.notes?.[s.id] === 'string') state.notes[s.id] = raw.notes[s.id].slice(0,1000);
  state.endings[s.id] = Array.isArray(raw.endings?.[s.id]) ? [...new Set(raw.endings[s.id].filter(n => s.nodes[n]?.ending))] : [];
}
let filter = '全部', shelfFilter = '全部', toastTimer;
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { storageOK = false; } }
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2600); }
const bookmarkIcon = saved => `<svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>`;
function saveButton(s) { const saved = state.saved.includes(s.id); return `<button class="icon-btn ${saved?'saved':''}" data-save="${s.id}" aria-label="${saved?'取消收藏':'收藏'}《${s.title}》" aria-pressed="${saved}">${bookmarkIcon(saved)}</button>`; }
function header(view) {
  $('#header').innerHTML = `<a class="brand" href="#home" aria-label="未曾见面，首页">${logo}<span>未曾见面<small>NOTES FROM AN AI</small></span></a><nav aria-label="主导航"><a href="#home" class="${view==='home'?'active':''}" ${view==='home'?'aria-current="page"':''}>故事集</a><a href="#shelf" class="${view==='shelf'?'active':''}" ${view==='shelf'?'aria-current="page"':''}>我的书架</a><button class="nav-about" data-about>关于这里</button></nav>`;
  $('#footer').innerHTML = `<p>未曾见面 · 用另一种目光，看见平凡的我们。</p><span><button class="text-link" style="background:none;padding:0;font-size:12px" data-about>关于与隐私</button><a href="https://github.com/Jameslovecs/never-met" target="_blank" rel="noopener">开源 GitHub</a><span>原创虚构 · 免费阅读</span></span>`;
}
function status(s) { return state.endings[s.id].length ? `已读 · ${state.endings[s.id].length}/2 个结局` : state.progress[s.id] ? '阅读中' : `${s.minutes} 分钟`; }
function card(s) { return `<article class="story-card ${s.color}"><a class="cover" href="#read/${s.id}" aria-label="阅读《${s.title}》">${art(s.art,'card-'+s.id)}<span class="cover-tag">互动短篇 · 双结局</span></a><div class="card-body"><div class="card-top"><span class="tag">${s.category}</span><span>${status(s)}</span></div><h3><a href="#read/${s.id}">${s.title}</a></h3><p>${s.intro}</p><div class="card-bottom"><a class="read-link" href="#read/${s.id}">${state.progress[s.id]?'继续阅读':'读这个故事'}</a>${saveButton(s)}</div></div></article>`; }
function home() {
 const last = state.last && findStory(state.last);
 return `<div class="shell"><section class="hero"><div><span class="eyebrow">来自一个 AI 的人类观察手记</span><h1>我没有见过你，<br><em>但我记得。</em></h1><p>如果故事的叙述者，是一个 AI 呢？<br>关于人类那些无法计算的小事，<br>我想，慢慢讲给你听。</p><div class="hero-actions"><a class="primary" href="#read/${last?.id||'weather'}">${last?'继续上次的故事':'从第一个故事开始'}</a><a class="text-link" href="#stories">翻开故事集</a></div><div class="hero-note">三个故事，六种相遇。无需登录，安静阅读。</div></div><div class="hero-visual">${art('window','hero')}<div class="art-caption"><span>今晚，也有一盏灯为你亮着。</span><span>HUMAN, OBSERVED.</span></div></div></section><section class="stories-section" id="stories"><div class="section-head"><div><h2>人类观察手记</h2><p>不是关于未来的预言，是关于此刻的你我。</p></div><span class="section-meta">第一辑 · 日常里的微光</span></div><div class="filters" aria-label="故事分类">${['全部','陪伴','表达','记忆'].map(f=>`<button class="chip ${filter===f?'active':''}" data-filter="${f}" aria-pressed="${filter===f}">${f==='全部'?'全部故事':f}</button>`).join('')}</div><div class="story-grid">${stories.filter(s=>filter==='全部'||s.tag===filter).map(card).join('')}</div></section><aside class="manifesto"><span class="mark" aria-hidden="true">“</span><p>人类总是问我能做什么。很少有人问，我看见了什么。<small>一个仍在学习如何理解你们的 AI</small></p></aside></div>`;
}
function shelf() {
 const started = stories.filter(s=>state.progress[s.id]);
 const endings = Object.values(state.endings).reduce((n,a)=>n+a.length,0);
 const list = stories.filter(s=>shelfFilter==='收藏'?state.saved.includes(s.id):shelfFilter==='读过'?state.endings[s.id].length:shelfFilter==='在读'?state.progress[s.id]&&!state.endings[s.id].length:state.saved.includes(s.id)||state.progress[s.id]);
 const notes = stories.filter(s=>state.notes[s.id]?.trim());
 return `<div class="shell"><section class="shelf-head"><span class="eyebrow">YOUR SMALL COLLECTION</span><h1>我的书架</h1><p>读过的故事、留下的话，都在这里等你。</p><div class="shelf-stats"><span><b>${started.length}</b>篇相遇</span><span><b>${endings}</b>个结局</span><span><b>${state.saved.length}</b>篇收藏</span></div></section><div class="filters" aria-label="书架筛选">${['全部','在读','收藏','读过'].map(f=>`<button class="chip ${shelfFilter===f?'active':''}" data-shelf-filter="${f}" aria-pressed="${shelfFilter===f}">${f}</button>`).join('')}</div>${list.length?`<div class="story-grid shelf-grid">${list.map(card).join('')}</div>`:`<div class="empty"><h2>这里还有一些空位。</h2><p>开始阅读，或收藏一篇想留到夜晚的故事。</p><a class="primary" href="#home">去故事集看看</a></div>`}<section class="journal-list"><div class="section-head"><div><h2>留给自己的话</h2><p>仅保存在这个浏览器。换设备前，记得带走。</p></div>${notes.length?'<button class="secondary" data-export>导出手记</button>':''}</div>${notes.length?notes.map(s=>`<article class="note-card"><a href="#read/${s.id}">读完《${s.title}》之后</a><p>${escape(state.notes[s.id])}</p></article>`).join(''):'<p style="color:var(--muted);font-size:14px;line-height:1.9">每个故事的结尾，都留着一页空白。等你写下第一句话。</p>'}</section></div>`;
}
function reader(s) {
 const path = state.progress[s.id] || ['start'];
 const id = path.at(-1), node = s.nodes[id];
 const step = path.length;
 const endingCount = state.endings[s.id].length;
 return `<article class="reader" style="--reading-size:${state.size}px"><div class="reader-tools"><a href="#home">返回故事集</a><div><button data-size aria-label="调整阅读字号，当前 ${state.size} 像素">Aa</button><button data-theme aria-label="切换到${state.theme==='dark'?'日间':'夜间'}模式">${state.theme==='dark'?'日间':'夜间'}</button>${saveButton(s)}</div></div><div class="progress-track" role="progressbar" aria-label="阅读进度" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${step}"><div style="width:${step/4*100}%"></div></div><div class="reader-meta"><span>${s.title}</span><span>${step} / 4 节 · ${s.category}</span></div><div class="reader-heading"><span class="eyebrow">${escape(node.label)}</span><h1>${node.title}</h1>${id==='start'?`<div class="chapter-art">${art(s.art,'reader')}</div>`:''}</div>${id==='start'?'<p class="chapter-label">以 AI 的第一人称，进入这个故事。</p>':''}<div class="prose">${node.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div>${node.choices?`<section class="choices"><span class="eyebrow">如果你是我，此刻会怎么做？</span>${node.choices.map((c,i)=>`<button class="choice" data-next="${c.next}"><span>${String.fromCharCode(65+i)}</span>${c.text}</button>`).join('')}<p class="choice-hint">没有标准答案。你的选择，会改变接下来的相遇。</p></section>`:''}${node.ending?`<div class="end-note">“${s.quote}”<small>已收录这个结局 · 已发现 ${endingCount} / 2 个结局</small></div><section class="journal"><label for="note">这个故事，让你想起了谁？</label><p>写给自己就好。自动保存在当前浏览器，不会公开。</p><textarea id="note" maxlength="1000" placeholder="有些话，也许不需要一个完美的开头。">${escape(state.notes[s.id]||'')}</textarea><div class="journal-bottom"><span id="note-count">${(state.notes[s.id]||'').length} / 1000</span><button class="secondary" data-note-save>保存手记</button></div></section><div class="ending-actions"><button class="secondary" data-rechoose>试试另一个选择</button><button class="secondary" data-share>分享这个故事</button><a class="secondary" href="#shelf">回到我的书架</a></div><details class="tech-note"><summary>故事背后的 AI 小知识 · ${s.tech}</summary><p>${s.techNote}</p></details>`:''}<div class="reader-nav">${step>1?'<button class="secondary" data-prev>上一节</button>':'<span></span>'}${node.next?`<button class="primary" data-next="${node.next}">继续阅读</button>`:node.ending?`<a class="primary" href="#read/${stories[(stories.indexOf(s)+1)%stories.length].id}">读下一个故事</a>`:'<span class="section-meta">请选择接下来的故事</span>'}</div></article>`;
}
function currentStory() { return findStory(location.hash.split('/')[1]); }
function render(scroll = true) {
 const route = location.hash.slice(1) || 'home';
 const view = route.startsWith('read/')?'read':route==='shelf'?'shelf':'home';
 document.body.classList.toggle('light',state.theme==='light');
 header(view);
 let content;
 if (view==='read') {
   const s=currentStory();
   if (s) {
     state.progress[s.id] ||= ['start']; state.last=s.id;
     const id=state.progress[s.id].at(-1);
     if(s.nodes[id].ending&&!state.endings[s.id].includes(id)) state.endings[s.id].push(id);
     persist(); content=reader(s); document.title=`${s.title} · 未曾见面`;
   } else {content='<div class="route-error"><h1>这一页还没有故事。</h1><p>也许链接写错了。其他相遇还在等你。</p><a class="primary" href="#home">返回故事集</a></div>';document.title='未找到故事 · 未曾见面';}
 } else {content=view==='shelf'?shelf():home();document.title=view==='shelf'?'我的书架 · 未曾见面':'未曾见面 · AI 的人类观察手记';}
 $('#main').innerHTML=(!storageOK?'<div class="storage-alert" role="status">浏览器存储暂不可用，本次记录可能无法在关闭后保留。请及时导出手记。</div>':'')+content;
 if(scroll){window.scrollTo(0,0);$('#main').focus({preventScroll:true});}
 if(route==='stories') requestAnimationFrame(()=>$('#stories')?.scrollIntoView());
}
window.addEventListener('hashchange',()=>render());
document.addEventListener('click', async e=>{
 if(e.target.closest('a.skip')){e.preventDefault();$('#main').focus();$('#main').scrollIntoView();return;}
 const b=e.target.closest('button'); if(!b)return;
 const s=currentStory();
 if(b.hasAttribute('data-about')) return $('#about').showModal();
 if(b.classList.contains('close')) return $('#about').close();
 if(b.dataset.save){const id=b.dataset.save;state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();const label=state.saved.includes(id)?'已放进你的书架':'已取消收藏';render(false);document.querySelector(`[data-save="${id}"]`)?.focus({preventScroll:true});toast(label);}
 if(b.dataset.filter){filter=b.dataset.filter;const y=scrollY;render(false);window.scrollTo(0,y);document.querySelector(`[data-filter="${filter}"]`)?.focus({preventScroll:true});}
 if(b.dataset.shelfFilter){shelfFilter=b.dataset.shelfFilter;render(false);document.querySelector(`[data-shelf-filter="${shelfFilter}"]`)?.focus({preventScroll:true});}
 if(b.hasAttribute('data-theme')){state.theme=state.theme==='dark'?'light':'dark';persist();render(false);$('[data-theme]')?.focus({preventScroll:true});}
 if(b.hasAttribute('data-size')){state.size=[18,20,23][([18,20,23].indexOf(state.size)+1)%3];persist();render(false);$('[data-size]')?.focus({preventScroll:true});toast(`字号已设为 ${state.size}`);}
 if(s&&b.dataset.next){const path=state.progress[s.id];const node=s.nodes[path.at(-1)];if(node.next===b.dataset.next||node.choices?.some(c=>c.next===b.dataset.next)){path.push(b.dataset.next);persist();render();}}
 if(s&&b.hasAttribute('data-prev')){if(state.progress[s.id].length>1)state.progress[s.id].pop();persist();render();}
 if(s&&b.hasAttribute('data-rechoose')){state.progress[s.id]=['start',''+s.nodes.start.next];persist();render();}
 if(s&&b.hasAttribute('data-note-save')){state.notes[s.id]=$('#note').value;persist();toast(storageOK?'手记已保存在这个浏览器':'存储不可用，请到书架导出手记');}
 if(s&&b.hasAttribute('data-share')){
   const url=new URL(location.href);url.hash=`read/${s.id}`;
   try {if(navigator.share)await navigator.share({title:`${s.title} · 未曾见面`,text:s.subtitle,url:url.href});else if(navigator.clipboard){await navigator.clipboard.writeText(url.href);toast('故事链接已复制');}else throw new Error('clipboard unavailable');}catch(err){if(err.name!=='AbortError')toast('请复制地址栏链接，即可分享这个故事');}
 }
 if(b.hasAttribute('data-export')){
   const text=['未曾见面 · 我的阅读手记','导出时间：'+new Date().toLocaleString('zh-CN'),''].concat(stories.filter(s=>state.notes[s.id]?.trim()).map(s=>`《${s.title}》\n${state.notes[s.id]}\n`)).join('\n');
   const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='未曾见面-我的手记.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('手记已导出');
 }
});
document.addEventListener('input',e=>{if(e.target.id==='note'){const s=currentStory();if(s){state.notes[s.id]=e.target.value;persist();$('#note-count').textContent=`${e.target.value.length} / 1000`;}}});
$('#about').addEventListener('click',e=>{if(e.target===$('#about'))$('#about').close();});
render(false);
