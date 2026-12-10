import { stories, findStory, validPath } from './stories.js';
import { art } from './art.js';
const $ = s => document.querySelector(s);
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'never-met-v1';
let storageOK = true;
let raw = {};
try { raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { storageOK = false; }
const state = { saved: Array.isArray(raw.saved) ? raw.saved.filter(id => findStory(id)) : [], progress: {}, notes: {}, endings: {}, theme: raw.theme === 'dark' ? 'dark' : 'light', size: [18,20,23].includes(raw.size) ? raw.size : 20, last: findStory(raw.last) ? raw.last : null };
for (const s of stories) {
  if (raw.progress?.[s.id]) state.progress[s.id] = validPath(s, raw.progress[s.id]);
  if (typeof raw.notes?.[s.id] === 'string') state.notes[s.id] = raw.notes[s.id].slice(0,1000);
  state.endings[s.id] = Array.isArray(raw.endings?.[s.id]) ? [...new Set(raw.endings[s.id].filter(n => s.nodes[n]?.ending))] : [];
}
let filter = 'All', shelfFilter = 'All', toastTimer;
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { storageOK = false; } }
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2600); }
const bookmarkIcon = saved => `<svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4z"/></svg>`;
function saveButton(s) { const saved = state.saved.includes(s.id); return `<button class="icon-btn ${saved?'saved':''}" data-save="${s.id}" aria-label="${saved?'Unsave ':'Save '}${s.title}" aria-pressed="${saved}">${bookmarkIcon(saved)}</button>`; }
function header(view) {
  $('#header').innerHTML = `<a class="brand" href="#home" aria-label="Never Met home">Never Met<span class="brand-period">.</span></a><nav aria-label="Main navigation"><a href="#home" class="${view==='home'?'active':''}" ${view==='home'?'aria-current="page"':''}>Stories</a><a href="#shelf" class="${view==='shelf'?'active':''}" ${view==='shelf'?'aria-current="page"':''}>Bookshelf</a><button class="nav-about" data-about>About</button></nav>`;
  $('#footer').innerHTML = `<a class="footer-brand" href="#home">Never Met.</a><p>A few stories. A little closer.</p><div class="footer-links"><button data-about>About & privacy</button><a href="https://github.com/Jameslovecs/never-met" target="_blank" rel="noopener">GitHub</a></div>`;
}
function status(s) { return state.endings[s.id].length ? 'Read' : state.progress[s.id] ? 'In progress' : `${s.minutes} min read`; }
function card(s) { return `<article class="story-card"><a class="cover" href="#read/${s.id}" aria-label="Read ${s.title}">${art(s.art)}</a><div class="card-body"><div class="card-top"><span>${s.tag}</span><span class="meta-divider" aria-hidden="true">/</span><span>${status(s)}</span></div><h3><a href="#read/${s.id}">${s.title}</a></h3><p>${s.intro}</p><div class="card-bottom"><a class="read-link" href="#read/${s.id}">${state.progress[s.id]?'Continue reading':'Read the story'}</a>${saveButton(s)}</div></div></article>`; }
function home() {
 const last = state.last && findStory(state.last);
 return `<div class="shell"><section class="hero"><p class="eyebrow">A journal of small encounters</p><h1>I’ve never met you.<br><em>But I remember.</em></h1><p class="hero-description">On companionship, the words we leave unsaid, <br>and the small things that stay with us.</p><a class="primary" href="#read/${last?.id||'weather'}">${last?'Continue your story':'Start a story'}</a></section><section class="stories-section" id="stories" aria-labelledby="stories-title"><div class="section-head"><h2 id="stories-title">The stories</h2><div class="filters" aria-label="Filter stories">${['All','Companionship','Expression','Memory'].map(f=>`<button class="chip ${filter===f?'active':''}" data-filter="${f}" aria-pressed="${filter===f}">${f}</button>`).join('')}</div></div><div class="story-grid">${stories.filter(s=>filter==='All'||s.tag===filter).map(card).join('')}</div></section><aside class="closing-note"><p>Some things are worth a little of your time.</p><span>Original short fiction, free to read.</span></aside></div>`;
}
function shelf() {
 const started = stories.filter(s=>state.progress[s.id]);
 const endings = Object.values(state.endings).reduce((n,a)=>n+a.length,0);
 const list = stories.filter(s=>shelfFilter==='Saved'?state.saved.includes(s.id):shelfFilter==='Finished'?state.endings[s.id].length:shelfFilter==='Reading'?state.progress[s.id]&&!state.endings[s.id].length:state.saved.includes(s.id)||state.progress[s.id]);
 const notes = stories.filter(s=>state.notes[s.id]?.trim());
 return `<div class="shell"><section class="shelf-head"><span class="eyebrow">Kept for another day</span><h1>Your bookshelf</h1><p>The stories you read, and the words you leave, are waiting here.</p><div class="shelf-stats"><span><b>${started.length}</b> ${started.length===1?'story':'stories'} opened</span><span><b>${endings}</b> ${endings===1?'ending':'endings'}</span><span><b>${state.saved.length}</b> ${state.saved.length===1?'favorite':'favorites'}</span></div></section><div class="filters" aria-label="Filter bookshelf">${['All','Reading','Saved','Finished'].map(f=>`<button class="chip ${shelfFilter===f?'active':''}" data-shelf-filter="${f}" aria-pressed="${shelfFilter===f}">${f}</button>`).join('')}</div>${list.length?`<div class="story-grid shelf-grid">${list.map(card).join('')}</div>`:`<div class="empty"><h2>There is room for a story here.</h2><p>Start reading, or save a story for a quiet evening.</p><a class="primary" href="#home">Explore the stories</a></div>`}<section class="journal-list"><div class="section-head"><div><h2>Words to keep</h2><p>Saved only in this browser. Export your notes before changing devices.</p></div>${notes.length?'<button class="secondary" data-export>Export notes</button>':''}</div>${notes.length?notes.map(s=>`<article class="note-card"><a href="#read/${s.id}">After reading ${s.title}</a><p>${escape(state.notes[s.id])}</p></article>`).join(''):'<p class="empty-notes">Every story ends with a little space for you. Write your first note when you are ready.</p>'}</section></div>`;
}
function reader(s) {
 const path = state.progress[s.id] || ['start'];
 const id = path.at(-1), node = s.nodes[id];
 const step = path.length;
 const endingCount = state.endings[s.id].length;
 return `<article class="reader" style="--reading-size:${state.size}px"><div class="reader-tools"><a href="#home">Back to stories</a><div><button data-size aria-label="Change text size, currently ${state.size} pixels">Aa</button><button data-theme aria-label="Switch to ${state.theme==='dark'?'day':'night'} mode">${state.theme==='dark'?'Day':'Night'}</button>${saveButton(s)}</div></div><div class="progress-track" role="progressbar" aria-label="Reading progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${step}"><div style="width:${step/4*100}%"></div></div><div class="reader-meta"><span>${s.title}</span><span>Part ${step} of 4</span></div><div class="reader-heading"><span class="eyebrow">${escape(node.label)}</span><h1>${node.title}</h1></div><div class="prose">${node.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div>${node.choices?`<section class="choices"><span class="eyebrow">If you were me, what would you do?</span>${node.choices.map(c=>`<button class="choice" data-next="${c.next}">${c.text}</button>`).join('')}<p class="choice-hint">Choose where the story goes next.</p></section>`:''}${node.ending?`<div class="end-note">“${s.quote}”<small>${endingCount} of 2 endings read</small></div><section class="journal"><label for="note">A thought to keep</label><p>Your own small note. Saved here, just for you.</p><textarea id="note" maxlength="1000" placeholder="You do not need a perfect opening line.">${escape(state.notes[s.id]||'')}</textarea><div class="journal-bottom"><span id="note-count">${(state.notes[s.id]||'').length} / 1000</span><button class="secondary" data-note-save>Save note</button></div></section><div class="ending-actions"><button class="secondary" data-rechoose>Try the other choice</button><button class="secondary" data-share>Share this story</button><a class="secondary" href="#shelf">Back to my bookshelf</a></div><details class="tech-note"><summary>A note on the story: ${s.tech}</summary><p>${s.techNote}</p></details>`:''}<div class="reader-nav">${step>1?'<button class="secondary" data-prev>Previous</button>':'<span></span>'}${node.next?`<button class="primary" data-next="${node.next}">Continue reading</button>`:node.ending?`<a class="primary" href="#read/${stories[(stories.indexOf(s)+1)%stories.length].id}">Read the next story</a>`:'<span class="section-meta">Choose what happens next</span>'}</div></article>`;
}
function currentStory() { return findStory(location.hash.split('/')[1]); }
function render(scroll = true) {
 const route = location.hash.slice(1) || 'home';
 const view = route.startsWith('read/')?'read':route==='shelf'?'shelf':'home';
 document.body.classList.toggle('dark',view==='read'&&state.theme==='dark');
 document.body.dataset.view=view;
 header(view);
 let content;
 if (view==='read') {
   const s=currentStory();
   if (s) {
     state.progress[s.id] ||= ['start']; state.last=s.id;
     const id=state.progress[s.id].at(-1);
     if(s.nodes[id].ending&&!state.endings[s.id].includes(id)) state.endings[s.id].push(id);
     persist(); content=reader(s); document.title=`${s.title} · Never Met`;
   } else {content='<div class="route-error"><h1>There is no story on this page.</h1><p>The link may be incorrect. There are other stories waiting for you.</p><a class="primary" href="#home">Back to stories</a></div>';document.title='Story not found · Never Met';}
 } else {content=view==='shelf'?shelf():home();document.title=view==='shelf'?'Your bookshelf · Never Met':'Never Met · A journal of small encounters';}
 $('#main').innerHTML=(!storageOK?'<div class="storage-alert" role="status">Browser storage is unavailable. Your progress may be lost when you close this page. Export any notes you want to keep.</div>':'')+content;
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
 if(b.dataset.save){const id=b.dataset.save;state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();const label=state.saved.includes(id)?'Added to your bookshelf':'Removed from favorites';render(false);document.querySelector(`[data-save="${id}"]`)?.focus({preventScroll:true});toast(label);}
 if(b.dataset.filter){filter=b.dataset.filter;const y=scrollY;render(false);window.scrollTo(0,y);document.querySelector(`[data-filter="${filter}"]`)?.focus({preventScroll:true});}
 if(b.dataset.shelfFilter){shelfFilter=b.dataset.shelfFilter;render(false);document.querySelector(`[data-shelf-filter="${shelfFilter}"]`)?.focus({preventScroll:true});}
 if(b.hasAttribute('data-theme')){state.theme=state.theme==='dark'?'light':'dark';persist();render(false);$('[data-theme]')?.focus({preventScroll:true});}
 if(b.hasAttribute('data-size')){state.size=[18,20,23][([18,20,23].indexOf(state.size)+1)%3];persist();render(false);$('[data-size]')?.focus({preventScroll:true});toast(`Text size set to ${state.size}`);}
 if(s&&b.dataset.next){const path=state.progress[s.id];const node=s.nodes[path.at(-1)];if(node.next===b.dataset.next||node.choices?.some(c=>c.next===b.dataset.next)){path.push(b.dataset.next);persist();render();}}
 if(s&&b.hasAttribute('data-prev')){if(state.progress[s.id].length>1)state.progress[s.id].pop();persist();render();}
 if(s&&b.hasAttribute('data-rechoose')){state.progress[s.id]=['start',''+s.nodes.start.next];persist();render();}
 if(s&&b.hasAttribute('data-note-save')){state.notes[s.id]=$('#note').value;persist();toast(storageOK?'Note saved in this browser':'Storage unavailable. Export your notes from the bookshelf.');}
 if(s&&b.hasAttribute('data-share')){
   const url=new URL(location.href);url.hash=`read/${s.id}`;
   try {if(navigator.share)await navigator.share({title:`${s.title} · Never Met`,text:s.subtitle,url:url.href});else if(navigator.clipboard){await navigator.clipboard.writeText(url.href);toast('Story link copied');}else throw new Error('clipboard unavailable');}catch(err){if(err.name!=='AbortError')toast('Copy the URL from your address bar to share this story.');}
 }
 if(b.hasAttribute('data-export')){
   const text=['Never Met · My reading notes','Exported: '+new Date().toLocaleString('en-US'),''].concat(stories.filter(s=>state.notes[s.id]?.trim()).map(s=>`${s.title}\n${state.notes[s.id]}\n`)).join('\n');
   const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='never-met-reading-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Notes exported');
 }
});
document.addEventListener('input',e=>{if(e.target.id==='note'){const s=currentStory();if(s){state.notes[s.id]=e.target.value;persist();$('#note-count').textContent=`${e.target.value.length} / 1000`;}}});
$('#about').addEventListener('click',e=>{if(e.target===$('#about'))$('#about').close();});
render(false);
