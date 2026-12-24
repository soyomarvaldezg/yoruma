/* ---------- seed ---------- */
const DEMO = [
  ['oltp','store',60,250,'OLTP Databases','Oracle · Salesforce'],
  ['events','queue',60,380,'Event Collectors','Segment · Snowplow'],
  ['files','file',60,490,'Object Storage','S3 · GCS · ADLS'],
  ['repl','box',330,250,'Data Replication','Fivetran · Airbyte'],
  ['stream','box',330,380,'Event Streaming','Kafka · Kinesis'],
  ['wh','store',590,130,'Data Warehouse','Snowflake · BigQuery'],
  ['lake','table',590,290,'Data Lake','Delta · Iceberg'],
  ['spark','box',860,290,'Spark Platform','Databricks · EMR'],
  ['model','table',1100,150,'Data Modeling','dbt · LookML'],
  ['dash','box',1100,380,'Dashboards','Looker · Superset'],
  ['serving','cloud',1330,250,'Serving Layer','Cube · Metabase'],
  ['analysts','people',1560,250,'Analysts','Business users']
];
const DEMO_LINKS = [
  ['oltp','repl'],['events','stream'],['files','lake'],['repl','wh'],
  ['repl','lake'],['stream','lake'],['lake','spark'],['wh','spark'],
  ['spark','model'],['model','dash'],['dash','serving'],['serving','analysts']
];

function loadDemo(){
  nodes = DEMO.map(([id,kind,x,y,title,sub]) => ({
    id, kind, title, sub, color:null, tcolor:null, scolor:null, fs:1,
    x, y, w:SIZE[kind][0], h:SIZE[kind][1]
  }));
  links = DEMO_LINKS.map(([a,b]) => ({
    id:'k'+(uid++), from:a, to:b, color:null, motion:null, label:'', bends:[]
  }));
  S.selNodes = []; S.selLinks = [];
  clearHistory();
}
function snapshot(){
  undoStack.push(JSON.stringify({
    nodes, links, clean: currentPage().clean === true
  }));
  if (undoStack.length > 60) undoStack.shift();
  redoStack.length = 0;
}
/* Opening a file replaces the whole document, so its undo step carries every
   page instead of only the shapes of the open one. */
function docEntry(){
  syncPage();
  return JSON.stringify({ doc: {
    nodes, links, motion: S.motion,
    view: { x: view.x, y: view.y, k: view.k },
    pages, page: pageId
  }});
}
function snapshotDoc(){
  undoStack.push(docEntry());
  if (undoStack.length > 60) undoStack.shift();
  redoStack.length = 0;
}
function scanIds(){
  uid = 1;
  pages.forEach(p => {
    [p.id, ...p.nodes.map(n => n.id), ...p.links.map(l => l.id)].forEach(id => {
      const m = /(\d+)$/.exec(String(id));
      if (m) uid = Math.max(uid, +m[1] + 1);
    });
  });
}
function applyDoc(d){
  pages = d.pages;
  pageId = d.page;
  syncPageInto(pageId);
  S.motion = d.motion;
  S.selNodes = []; S.selLinks = [];
  hoverId = null; hoverLinkId = null; lastHit = { id:null, t:0 };
  compare = null; deltaView = null; trace = null;
  scanIds();
  pageHist = new WeakMap();
  if (d.view){ view.x = d.view.x; view.y = d.view.y; view.k = d.view.k; applyView(); }
  else fit();
  renderPages();
  render();
}
function undo(){
  const raw = undoStack.pop();
  if (!raw) return;
  const d = JSON.parse(raw);
  if (d.doc){
    redoStack.push(docEntry());
    if (redoStack.length > 60) redoStack.shift();
    applyDoc(d.doc);
    return;
  }
  redoStack.push(JSON.stringify({
    nodes, links, clean: currentPage().clean === true
  }));
  if (redoStack.length > 60) redoStack.shift();
  nodes = d.nodes; links = d.links;
  const p = currentPage();
  if (d.clean) p.clean = true; else delete p.clean;
  S.selNodes = []; S.selLinks = [];
  render();
}
function redo(){
  const raw = redoStack.pop();
  if (!raw) return;
  const d = JSON.parse(raw);
  if (d.doc){
    undoStack.push(docEntry());
    if (undoStack.length > 60) undoStack.shift();
    applyDoc(d.doc);
    return;
  }
  undoStack.push(JSON.stringify({
    nodes, links, clean: currentPage().clean === true
  }));
  if (undoStack.length > 60) undoStack.shift();
  nodes = d.nodes; links = d.links;
  const p = currentPage();
  if (d.clean) p.clean = true; else delete p.clean;
  S.selNodes = []; S.selLinks = [];
  render();
}

/* Undo is the history of one page. Each page keeps its own stacks, swapped in
   when it opens, so an undo in the open page can never write another page's
   shapes into it and autosave can never persist the mix. */
let pageHist = new WeakMap();
function stashHistory(){
  const p = pageById(pageId);
  if (p) pageHist.set(p, { undo: undoStack.slice(), redo: redoStack.slice() });
}
function useHistory(p){
  const h = p ? pageHist.get(p) : null;
  undoStack.length = 0;
  redoStack.length = 0;
  if (h){ undoStack.push(...h.undo); redoStack.push(...h.redo); }
}
function clearHistory(){
  const p = pageById(pageId);
  if (p) pageHist.delete(p);
  undoStack.length = 0;
  redoStack.length = 0;
}

/* ---------- pages ---------- */
let pages = [{ id:'p1', name:'Page 1', nodes:[], links:[], view:null }];
let pageId = 'p1';
const pageById = id => pages.find(p => p.id === id) || pages[0];
const currentPage = () => pageById(pageId);
/* A page is clean if it was switched on explicitly (even while empty) or if
   any shape on it carries the clean flag, which is how text files arrive. */
function pageIsClean(){
  const p = currentPage();
  return !!(p && p.clean === true) || nodes.some(n => n.clean === true);
}
function nodeIsClean(n){
  return !!(n && (n.clean === true || pageIsClean()));
}
function setPageClean(on){
  syncPage();
  const p = currentPage();
  if (pageIsClean() === !!on){
    if (typeof syncStyleBtn === 'function') syncStyleBtn();
    return;
  }
  snapshot();
  nodes.forEach(n => {
    if (on) n.clean = true;
    else delete n.clean;
  });
  if (on) p.clean = true; else delete p.clean;
  hoverLinkId = null;
  render(); renderPages(); save();
  if (typeof syncStyleBtn === 'function') syncStyleBtn();
}
let compare = null, deltaView = null, dragPageId = null;
function syncPage(){
  const p = currentPage();
  p.nodes = nodes;
  p.links = links;
  p.view = { x:view.x, y:view.y, k:view.k };
  pageId = p.id;
}
function syncPageInto(id){
  const p = pageById(id);
  pageId = p.id;
  nodes = p.nodes;
  links = p.links;
  return p;
}
function renderPages(){
  const el = document.getElementById('pages');
  if (!el) return;
  el.innerHTML = '';
  pages.forEach(p => {
    const b = document.createElement('button');
    b.className = 'page-tab' + (p.id === pageId ? ' on' : '');
    b.textContent = p.name;
    b.title = 'Open ' + p.name + ' — drag to reorder, double-click to rename';
    b.dataset.page = p.id;
    b.addEventListener('click', () => switchPage(p.id));
    b.draggable = true;
    b.addEventListener('dragstart', ev => {
      dragPageId = p.id;
      b.classList.add('dragging');
      ev.dataTransfer.effectAllowed = 'move';
      try { ev.dataTransfer.setData('text/plain', p.id); } catch (e){}
    });
    b.addEventListener('dragend', () => {
      dragPageId = null;
      b.classList.remove('dragging');
      el.querySelectorAll('.page-tab.drop').forEach(x => x.classList.remove('drop'));
    });
    b.addEventListener('dragover', ev => {
      if (!dragPageId || dragPageId === p.id) return;
      ev.preventDefault();
      ev.dataTransfer.dropEffect = 'move';
      b.classList.add('drop');
    });
    b.addEventListener('dragleave', () => b.classList.remove('drop'));
    b.addEventListener('drop', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      b.classList.remove('drop');
      if (!dragPageId || dragPageId === p.id) return;
      movePage(dragPageId, p.id);
    });
    b.addEventListener('dblclick', ev => {
      ev.preventDefault();
      const name = prompt('Page name', p.name);
      if (name && name.trim()){ p.name = name.trim().slice(0, 40); renderPages(); save(); }
    });
    if (pages.length > 1){
      const x = document.createElement('span');
      x.className = 'page-x';
      x.textContent = '×';
      x.title = 'Delete this page';
      x.addEventListener('click', ev => { ev.stopPropagation(); deletePage(p.id); });
      b.appendChild(x);
    }
    el.appendChild(b);
  });
  const add = document.createElement('button');
  add.className = 'page-add';
  add.textContent = '+';
  add.title = 'New page (⌥→ from the last one)';
  add.setAttribute('aria-label', 'New page');
  add.addEventListener('click', () => addPage());
  el.appendChild(add);
  const dup = document.createElement('button');
  dup.className = 'page-add page-icon';
  dup.textContent = '⧉';
  dup.title = 'Duplicate this page';
  dup.setAttribute('aria-label', 'Duplicate page');
  dup.addEventListener('click', () => duplicatePage(pageId));
  el.appendChild(dup);
  if (pages.length > 1){
    const cmp = document.createElement('button');
    cmp.className = 'page-add page-icon page-cmp' + (compare ? ' on' : '');
    cmp.textContent = '⇄';
    cmp.title = compare
      ? 'Exit compare · ' + pageById(compare.from).name + ' → ' + currentPage().name +
        ' · ' + compareSummary()
      : 'Compare with another page';
    cmp.setAttribute('aria-label', 'Compare pages');
    cmp.setAttribute('aria-pressed', compare ? 'true' : 'false');
    cmp.addEventListener('click', () => {
      if (compare) exitCompare();
      else openCompareMenu();
    });
    el.appendChild(cmp);
  }
  if (pages.length < 2) el.classList.add('single'); else el.classList.remove('single');
  el.ondragover = ev => { if (dragPageId) ev.preventDefault(); };
  el.ondrop = ev => {
    if (!dragPageId || ev.target.closest('.page-tab')) return;
    ev.preventDefault();
    movePage(dragPageId, null);
  };
}

function movePage(id, beforeId){
  const from = pages.findIndex(p => p.id === id);
  if (from < 0) return;
  const to = beforeId == null ? pages.length : pages.findIndex(p => p.id === beforeId);
  if (to < 0) return;
  const [p] = pages.splice(from, 1);
  pages.splice(to, 0, p);
  renderPages();
  save();
}

function movePageBy(id, delta){
  const from = pages.findIndex(p => p.id === id);
  if (from < 0) return;
  const to = from + delta;
  if (to < 0 || to >= pages.length) return;
  const [p] = pages.splice(from, 1);
  pages.splice(to, 0, p);
  renderPages();
  save();
}

function duplicatePage(id){
  syncPage();
  stashHistory();
  const src = pageById(id || pageId);
  const p = {
    id:'p' + (++uid),
    name: (src.name + ' copy').slice(0, 40),
    nodes: JSON.parse(JSON.stringify(src.nodes)),
    links: JSON.parse(JSON.stringify(src.links)),
    view: src.view ? { x:src.view.x, y:src.view.y, k:src.view.k } : null,
    ...(src.clean === true || src.nodes.some(n => n.clean === true) ? { clean:true } : {})
  };
  pages.push(p);
  pageId = p.id;
  nodes = p.nodes; links = p.links;
  useHistory(p);
  S.selNodes = []; S.selLinks = [];
  compare = { from: src.id }; deltaView = null; trace = null;
  render(); renderPages(); save();
  if (p.view){ view.x = p.view.x; view.y = p.view.y; view.k = p.view.k; applyView(); }
  else fit();
  compareToast();
  return p;
}

const CMP_SEEN = 'yoruma.compare.legend.v1';
function compareToast(){
  if (!compare) return;
  let seen = false;
  try { seen = localStorage.getItem(CMP_SEEN) === '1'; } catch (e){}
  const pair = pageById(compare.from).name + ' → ' + currentPage().name;
  toast(seen ? 'Comparing ' + pair + ' · ⇄ exits'
    : 'Compare on · green new · amber changed · grey unchanged · ⇄ exits', 4200);
  try { localStorage.setItem(CMP_SEEN, '1'); } catch (e){}
}

function compareData(){
  if (!compare) return null;
  const before = pages.find(p => p.id === compare.from);
  if (!before) return null;
  const old = new Map(before.nodes.map(n => [n.id, n]));
  const byId = new Map();
  nodes.forEach(n => {
    const o = old.get(n.id);
    if (!o) byId.set(n.id, 'added');
    else if (Math.abs(o.x - n.x) > 8 || Math.abs(o.y - n.y) > 8 ||
             Math.abs(o.w - n.w) > 8 || Math.abs(o.h - n.h) > 8)
      byId.set(n.id, 'moved');
    else if (o.title !== n.title || o.sub !== n.sub || o.kind !== n.kind ||
             o.color !== n.color || o.fill !== n.fill ||
             o.tcolor !== n.tcolor || o.scolor !== n.scolor ||
             o.dash !== n.dash || o.solid !== n.solid || o.stroke !== n.stroke ||
             o.stacked !== n.stacked || o.stretch !== n.stretch ||
             o.bold !== n.bold || o.italic !== n.italic || o.fs !== n.fs)
      byId.set(n.id, 'edited');
    else byId.set(n.id, 'unchanged');
  });
  const now = new Set(nodes.map(n => n.id));
  const removed = before.nodes.filter(n => !now.has(n.id));

  const oldLinks = new Map((before.links || []).map(l => [l.id, l]));
  const linkById = new Map();
  const nowLinks = new Set(links.map(l => l.id));
  links.forEach(l => {
    const o = oldLinks.get(l.id);
    if (!o) linkById.set(l.id, 'added');
    else if (o.from !== l.from || o.to !== l.to) linkById.set(l.id, 'rewired');
    else if (o.label !== l.label || o.proto !== l.proto || o.host !== l.host ||
             o.color !== l.color || o.dash !== l.dash)
      linkById.set(l.id, 'edited');
    else linkById.set(l.id, 'unchanged');
  });
  const linksRemoved = (before.links || []).filter(l => !nowLinks.has(l.id));

  const counts = { added:0, moved:0, edited:0, removed:removed.length,
    linksAdded:0, linksRewired:0, linksEdited:0, linksRemoved:linksRemoved.length };
  byId.forEach(v => { if (v !== 'unchanged') counts[v]++; });
  linkById.forEach(v => {
    if (v === 'added') counts.linksAdded++;
    if (v === 'rewired') counts.linksRewired++;
    if (v === 'edited') counts.linksEdited++;
  });
  const hasChanges = counts.added + counts.moved + counts.edited + counts.removed +
    counts.linksAdded + counts.linksRewired + counts.linksEdited + counts.linksRemoved > 0;
  return { byId, removed, linkById, linksRemoved, counts, hasChanges, before, old };
}

function compareSummary(){
  const d = compareData();
  if (!d) return '';
  const c = d.counts, parts = [];
  if (c.added) parts.push('+' + c.added + ' shapes');
  if (c.moved) parts.push(c.moved + ' moved');
  if (c.edited) parts.push(c.edited + ' edited');
  if (c.removed) parts.push('−' + c.removed + ' shapes');
  if (c.linksAdded) parts.push('+' + c.linksAdded + ' arrows');
  if (c.linksRewired) parts.push(c.linksRewired + ' rewired');
  if (c.linksEdited) parts.push(c.linksEdited + ' edited arrows');
  if (c.linksRemoved) parts.push('−' + c.linksRemoved + ' arrows');
  return parts.length ? parts.join(' · ') : 'no changes';
}

function exitCompare(){
  compare = null; deltaView = null;
  renderPages(); render();
}

function openCompareMenu(){
  const menu = document.getElementById('compare-menu');
  if (!menu) return;
  menu.innerHTML = '';
  pages.filter(p => p.id !== pageId).forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = p.name;
    b.addEventListener('click', () => {
      compare = { from: p.id };
      menu.classList.remove('on');
      renderPages(); render(); fit(); save();
      compareToast();
    });
    menu.appendChild(b);
  });
  menu.classList.add('on');
}

document.addEventListener('pointerdown', ev => {
  const menu = document.getElementById('compare-menu');
  if (!menu || !menu.classList.contains('on')) return;
  if (menu.contains(ev.target) ||
      (ev.target.closest && ev.target.closest('.page-cmp'))) return;
  menu.classList.remove('on');
});

function switchPage(id){
  if (id === pageId) return;
  compare = null; deltaView = null; trace = null;
  syncPage();
  stashHistory();
  const p = pageById(id);
  pageId = p.id;
  nodes = p.nodes;
  links = p.links;
  useHistory(p);
  S.selNodes = []; S.selLinks = [];
  hoverId = null; hoverLinkId = null; lastHit = { id:null, t:0 };
  inked = inked; // ink is global, not per page
  render();
  if (p.view){ view.x = p.view.x; view.y = p.view.y; view.k = p.view.k; applyView(); }
  else fit();
  renderPages();
  save();
}
function addPage(name){
  compare = null; deltaView = null; trace = null;
  syncPage();
  stashHistory();
  const p = { id:'p' + (++uid), name: (name || ('Page ' + (pages.length + 1))).slice(0, 40),
    nodes:[], links:[], view:null, ...(pageIsClean() ? { clean:true } : {}) };
  pages.push(p);
  pageId = p.id;
  nodes = []; links = [];
  useHistory(p);
  S.selNodes = []; S.selLinks = [];
  render(); renderPages(); fit(); save();
  return p;
}
function deletePage(id){
  compare = null; deltaView = null; trace = null;
  syncPage();
  if (pages.length < 2){ toast('the document needs at least one page'); return; }
  const p = pageById(id);
  if ((p.nodes.length || p.links.length) &&
      !confirm('Delete “' + p.name + '” and everything on it?')) return;
  pages = pages.filter(x => x.id !== p.id);
  if (pageId === p.id){
    pageId = pages[0].id;
    nodes = pages[0].nodes; links = pages[0].links;
    useHistory(pages[0]);
    S.selNodes = []; S.selLinks = [];
    render();
    if (pages[0].view){ view.x = pages[0].view.x; view.y = pages[0].view.y; view.k = pages[0].view.k; applyView(); }
    else fit();
  }
  renderPages(); save();
  toast('page deleted');
}

/* ---------- persistence ---------- */
const KEY = 'yoruma.doc.v1';
const BROKEN_KEY = 'yoruma.doc.v1.broken';
let saveTimer = null, saveWarned = false;
let restoreError = null, recoveryRaw = null, tabConflict = false;
function saveNow(quiet){
  const warn = document.getElementById('save-warn');
  if (tabConflict) return false;
  try {
    syncPage();
    localStorage.setItem(KEY, JSON.stringify({
      nodes, links, motion:S.motion,
      view:{ x:view.x, y:view.y, k:view.k },
      pages, page: pageId
    }));
    if (warn) warn.classList.remove('on');
    if (saveWarned && !quiet) toast('autosave resumed');
    saveWarned = false;
    return true;
  } catch (e){
    if (warn) warn.classList.add('on');
    if (!saveWarned && !quiet) toast('autosave failed: storage full or blocked', 6000);
    else if (!saveWarned) console.warn('yoruma autosave failed', e);
    saveWarned = true;
    return false;
  }
}
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 400);
}
function contentPayload(){
  syncPage();
  return JSON.stringify({ nodes, links, motion:S.motion, pages, page: pageId });
}
function restore(){
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || !Array.isArray(d.nodes)) throw new Error('not a yoruma document');
    const doc = parseDoc(JSON.stringify({
      format:'yoruma', version:1,
      nodes:d.nodes, links:Array.isArray(d.links) ? d.links : [],
      motion:d.motion, view:d.view, pages:d.pages, page:d.page
    }));
    pages = doc.pages;
    pageId = doc.page;
    syncPageInto(pageId);
    S.motion = doc.motion;
    if (doc.view){ view.x = doc.view.x; view.y = doc.view.y; view.k = doc.view.k; }
    uid = 1;
    pages.forEach(p => [...p.nodes, ...p.links].forEach(o => {
      const m = /(\d+)$/.exec(String(o.id));
      if (m) uid = Math.max(uid, +m[1] + 1);
    }));
    const pm = /(\d+)$/.exec(String(pageId));
    if (pm) uid = Math.max(uid, +pm[1] + 1);
    return true;
  } catch (e){
    restoreError = e;
    recoveryRaw = raw;
    try { if (raw) localStorage.setItem(BROKEN_KEY, raw); } catch (e2){}
    return false;
  }
}
function showRecovery(){
  try { recoveryRaw = recoveryRaw || localStorage.getItem(BROKEN_KEY); } catch (e){}
  if (!recoveryRaw) return;
  const b = document.getElementById('recover-warn');
  if (b) b.classList.add('on');
  toast('saved document was unreadable; RECOVER downloads a copy', 6000);
}
function downloadRecovery(){
  let raw = recoveryRaw;
  if (!raw){ try { raw = localStorage.getItem(BROKEN_KEY); } catch (e){} }
  if (!raw){ toast('no recovery copy'); return; }
  download('yoruma-recovery.json', new Blob([raw], { type:'application/json' }));
  recoveryRaw = null;
  try { localStorage.removeItem(BROKEN_KEY); } catch (e){}
  const b = document.getElementById('recover-warn');
  if (b) b.classList.remove('on');
  toast('recovery json downloaded');
}

