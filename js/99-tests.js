if (/selftest/.test(location.search)){
  localStorage.removeItem(KEY);
  nodes = nodes.slice(0, 4);
  links = links.slice(0, 2);
  nodes.push({ id:'z1', kind:'zone', title:'Ingestion zone', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:20, y:540, w:520, h:210 });
  nodes.push({ id:'t1', kind:'table', title:'Table X',
    sub:'From Customers here is something that I was okish but no and more words',
    color:null, tcolor:'#08829C', scolor:null, fs:1, x:620, y:540, w:200, h:96 });
  links.push({ id:'k90', from:'oltp', to:'events', color:'#8F2D45', motion:'both',
    label:'changes', way:null });
  nodes.push({ id:'sh1', kind:'shield', title:'Governance', sub:'policy', color:'#08829C',
    tcolor:'#08829C', scolor:null, fill:'#E6EDF2', fs:1, x:760, y:560, w:260, h:200 });
  nodes.push({ id:'ln1', kind:'line', title:'', sub:'', color:'#8F2D45', tcolor:null,
    scolor:null, fill:null, fs:1, x:60, y:760, w:320, h:120, flip:false });
  ['agent','contract','video','media'].forEach((k, i) => {
    nodes.push({ id:'g_'+k, kind:k, title:k, sub:'', color:null, tcolor:null,
      scolor:null, fill:null, fs:1, x:700 + i*190, y:700, w:172, h:110 });
  });
  S.selNodes = ['repl'];
  nodes = [
    { id:'A', kind:'box', title:'A', sub:'', color:null, tcolor:null, scolor:null,
      fill:null, fs:1, x:120, y:120, w:180, h:110 },
    { id:'B', kind:'box', title:'B', sub:'', color:null, tcolor:null, scolor:null,
      fill:null, fs:1, x:520, y:120, w:180, h:110 }
  ];
  links = [
    { id:'k1', from:'A', to:'B', color:null, motion:null, label:'',
      way:null, head:true, fromSide:'e', fromT:0.5, toSide:'s', toT:0.3 },
    { id:'k2', from:'A', to:'B', color:null, motion:null, label:'',
      way:null, head:true, fromSide:'s', fromT:0.7, toSide:'e', toT:0.2 },
    { id:'k3', from:'A', to:'B', color:null, motion:null, label:'',
      way:null, head:true, fromSide:'w', fromT:0, toSide:'w', toT:0 }
  ];
  S.selNodes = []; S.selLinks = ['k1'];
  render(); fit();

  document.title = 'selftest';
}

if (/[?&]test/.test(location.search)){
  const backup = localStorage.getItem('yoruma.doc.v1');
  const R = [];
  const ok = (n, c) => { R.push((c ? 'PASS' : 'FAIL') + '  ' + n); console.log((c?'PASS':'FAIL'), n, 'nodes', nodes.length, 'links', links.length, 'selL', S.selLinks.length); };
  const send = (type, w, target) => {
    const q = toScreen(w);
    const e = new PointerEvent(type, { bubbles:true, cancelable:true,
      clientX:q.x, clientY:q.y, button:0, buttons: type === 'pointerup' ? 0 : 1,
      pointerId:1, isPrimary:true, pointerType:'mouse' });
    (target || stage).dispatchEvent(e);
  };
  const drag = (a, b, target) => { send('pointerdown', a, target); send('pointermove', b, target); send('pointerup', b, target); };

  const n0 = nodes.length;
  setTool('box', 'draw');
  drag({x:1250,y:640},{x:1370,y:700});
  const box = nodes[nodes.length-1];
  ok('create box by drag', nodes.length === n0+1 && box.kind === 'box');

  box.logo = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  render();
  ok('card logo', !!stage.querySelector(`g.node[data-id="${box.id}"] [data-role="logo"]`));
  ok('logo name match', pickSvg([{ title:'Snowflake', route:'x' }], 'snow flake').title === 'Snowflake' &&
     !pickSvg([{ title:'Snowflake', route:'x' }], 'oracle'));
  ok('logo slug', logoSlug('Power BI') === 'power-bi' && logoSlug('  Apache Kafka ') === 'apache-kafka');
  ok('an SVG with an XML prolog still counts as a logo',
     !!svgFromText('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE svg>\n<svg width="10"><path/></svg>') &&
     !svgFromText('not an svg at all') &&
     svgFromText('<svg viewBox="0 0 24 24"><path/></svg>').startsWith('<svg xmlns='));
  ok('brand tile url', brandThumb('dbt').endsWith('/dbt.svg') &&
     brandThumb('power-bi').includes('microsoft-power-bi'));
  ok('logo aspect', Math.abs(svgAspect('<svg viewBox="0 0 512 196"></svg>') - 2.612) < 0.01 &&
     Math.abs(svgAspect('<svg viewBox="0 0 256 256"></svg>') - 1) < 0.01);
  const lgNode = { id:'lgx', kind:'logo', title:'', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:420, y:420, w:100, h:100,
    logo:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' };
  nodes.push(lgNode); render();
  ok('logo node', !!stage.querySelector('g.node[data-id="lgx"] [data-role="logo"]'));
  nodes.pop(); render();
  delete box.logo;
  render();

  nodes.push(lgNode);
  lgNode.title = 'S3';
  lgNode.sub = 'bucket';
  render();
  const lgText = stage.querySelector(`g.node[data-id="lgx"] [data-role="title"]`);
  const lgSub = stage.querySelector(`g.node[data-id="lgx"] [data-role="sub"]`);
  ok('an icon takes a title and subtitle',
     !!lgText && lgText.textContent === 'S3' && !!lgSub && lgSub.textContent === 'bucket');
  editNode(lgNode);
  edTitle.value = 'Object storage';
  commitEdit();
  ok('double-clicking an icon opens its text',
     lgNode.title === 'Object storage' &&
     !!stage.querySelector('g.node[data-id="lgx"] [data-role="title"]'));
  ok('icon captions are not linted as overflow',
     !lintIssues().some(x => x.id === 'lgx'));
  nodes.pop(); render();

  ok('icon pack ships monochrome glyphs',
     ICON_PACK.length >= 100 && ICON_PACK.every(ic => ic.d.includes('<path')));
  ok('concept glyphs cover the vendor-free gaps',
     LOCAL_ICONS.length === ICON_PACK.length + ROLE_ICONS.length + STATES.length + LOOPS.length &&
     CONCEPTS.every(c => c.d.includes('stroke="currentColor"')) &&
     iconSearch('vpc').some(c => c.n === 'Network') &&
     iconSearch('feature store').some(c => c.n === 'Feature store') &&
     !!iconByName('load balancer'));
  ok('Hugeicons role glyphs are bundled as currentColor stroke glyphs',
     HUGEICONS.length >= 55 &&
     HUGEICONS.every(c => c.d.includes('stroke="currentColor"') &&
       c.d.includes('fill="none"') && !c.d.includes('#141B34')) &&
     ['schema', 'backup', 'archive', 'router', 'gpu', 'webhook', 'audit', 'scheduler',
      'encryption', 'mfa', 'csv file', 'cloud ingest', 'git pull request', 'timeline']
       .every(n => !!iconByName(n)) &&
     iconByName('schema').n === 'Schema' &&
     iconByName('gpu').n === 'GPU' &&
     iconByName('encryption').n === 'Encryption' &&
     iconByName('timeline').n === 'Timeline');
  ok('icon search matches names and tags',
     iconSearch('kafka').some(ic => ic.n === 'Apache Kafka') &&
     iconSearch('events').some(ic => ic.n === 'Apache Kafka') &&
     iconSearch('s3').some(ic => ic.n === 'MinIO') &&
     iconSearch('zzzzz').length === 0);
  ok('icon lookup by name or alias',
     iconByName('Apache Kafka') === iconByName('kafka') &&
     iconByName('s3') === iconByName('MinIO') && iconByName('nothing here') === null);
  ok('role glyphs cover files, containers, browsers and quality',
     ['file', 'csv', 'container', 'podman', 'browser', 'data quality', 'dashboard',
      'quarantine'].every(n => !!iconByName(n)) &&
     iconByName('api').n === 'API' &&
     iconByName('container') === iconByName('podman') &&
     iconByName('csv').n === 'Table format' &&
     iconByName('dashboard').n === 'BI workspace' &&
     iconByName('quarantine').n === 'Blocked');
  ok('role glyphs cover data, software and infrastructure gaps',
     ['unstructured data', 'file transfer', 'ftp', 'sftp', 'data contract', 'policy',
      'privacy', 'search index', 'cache', 'service', 'source code', 'package',
      'terminal', 'ci/cd', 'test', 'mobile app', 'server', 'block storage',
      'firewall', 'logs', 'cost', 'finops'].every(n => !!iconByName(n)) &&
     iconByName('file transfer').n === 'File transfer' &&
     iconByName('ftp') === iconByName('File transfer') &&
     iconByName('data mart').n === 'Data warehouse' &&
     iconByName('firewall').n === 'Firewall' &&
     iconByName('logs').n === 'Logs' &&
     iconByName('cache').n === 'Cache' &&
     CONCEPTS.length >= 56);
  const kafka = iconByName('kafka');
  const kafkaInner = monoInner(iconDataUri(kafka), '#4263EB');
  ok('mono icon swaps its ink',
     kafkaInner && kafkaInner.includes('#4263EB') && !kafkaInner.includes('currentColor'));

  box.color = '#099268';
  S.selNodes = [box.id]; S.selLinks = [];
  placeIcon(kafka);
  render();
  const monoPath = stage.querySelector(`g.node[data-id="${box.id}"] [data-role="logo"] path`);
  ok('clicking an icon paints the selected card',
     box.mono === true && box.logo.startsWith('data:image/svg+xml') &&
     !!monoPath && monoPath.getAttribute('fill') === '#099268');
  ok('icon tint follows the outline colour',
     (() => {
       box.color = '#4263EB'; render();
       const p = stage.querySelector(`g.node[data-id="${box.id}"] [data-role="logo"] path`);
       return !!p && p.getAttribute('fill') === '#4263EB';
     })());
  delete box.mono;

  const monoDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'mono1', kind:'logo', x:0, y:0, w:40, h:40, mono:true,
      logo:iconDataUri(kafka) },
      { id:'mono2', kind:'logo', x:0, y:0, w:40, h:40, mono:true }] }));
  ok('document keeps the mono flag',
     monoDoc.nodes[0].mono === true && !('mono' in monoDoc.nodes[1]));

  const iconModel = parseText('card Kafka:\n  icon: kafka');
  ok('text format takes an icon name', iconModel.shapes[0].props.icon === 'kafka');
  let badIcon = false;
  try { parseText('card A:\n  icon:'); } catch (e){ badIcon = /icon needs a value/.test(e.message); }
  ok('text format rejects an empty icon', badIcon);

  const iconGrid = document.getElementById('icon-grid');
  const iconFilterEl = document.getElementById('icon-filter');
  iconFilterEl.value = 'kafka';
  iconFilterEl.dispatchEvent(new Event('input'));
  ok('sidebar icon search narrows the grid',
     iconGrid.querySelectorAll('.icon-tile').length >= 1 &&
     /Kafka/.test(iconGrid.textContent));
  iconFilterEl.value = '';
  iconFilterEl.dispatchEvent(new Event('input'));
  ok('sidebar icon grid returns to the whole pack',
     iconGrid.querySelectorAll('.icon-tile').length === LOCAL_ICONS.length &&
     ICON_PACK.length >= 100 &&
     LOCAL_ICONS.length === ICON_PACK.length + ROLE_ICONS.length + STATES.length + LOOPS.length);
  ok('the empty picker groups its icons under headings',
     Array.from(iconGrid.querySelectorAll('.icon-section')).map(h => h.textContent)
       .join(',') === 'Plumbing,Status,Loops,Pack' &&
     ICON_SECTIONS().length === 5);
  iconFilterEl.value = 'tableau';
  iconFilterEl.dispatchEvent(new Event('input'));
  ok('brand marks join the same search box',
     !!iconFilterEl && Array.from(iconGrid.querySelectorAll('.icon-tile.brand img'))
       .some(img => /tableau\.svg/.test(img.src)));
  iconFilterEl.value = '';
  iconFilterEl.dispatchEvent(new Event('input'));
  const nLogo = nodes.length;
  S.selNodes = [];
  placeIcon(iconByName('docker'));
  const made = nodes[nodes.length-1];
  ok('an icon with no selection lands as its own shape',
     nodes.length === nLogo+1 && made.kind === 'logo' && made.mono === true);
  nodes.pop(); S.selNodes = []; render();

  const iconTargetKeepN = nodes, iconTargetKeepL = links;
  const iconTargetUndo = undoStack.length, iconTargetRedo = redoStack.length;
  const targetKinds = ['store','file','api','dashboard','people'];
  const iconTargeted = targetKinds.every(kind => {
    const n = { id:'it_' + kind, kind, title:kind, sub:'', color:null, tcolor:null,
      scolor:null, fill:null, fs:1, x:100, y:100, w:SIZE[kind][0], h:SIZE[kind][1] };
    nodes = [n]; links = []; S.selNodes = [n.id]; render();
    const before = nodes.length;
    placeIcon(iconByName('PostgreSQL'));
    return nodes.length === before && !!n.logo && n.mono === true &&
      !!stage.querySelector(`g.node[data-id="${n.id}"] [data-role="logo"]`);
  });
  ok('the icon picker targets every selected shape kind', iconTargeted);
  const detachTarget = nodes[0];
  const detachedTarget = detachIcon(detachTarget);
  ok('an icon on a non-card shape can be peeled off',
     !!detachedTarget && !detachTarget.logo && nodes.length === 2);
  nodes = iconTargetKeepN; links = iconTargetKeepL; S.selNodes = []; S.selLinks = [];
  undoStack.length = iconTargetUndo; redoStack.length = iconTargetRedo;
  render(); saveNow(true);

  ok('image insert lives in the top bar, not the draw grid',
     !!document.getElementById('btn-image') &&
     !document.querySelector('#tools button[data-tool="image"]') &&
     !document.getElementById('btn-insert'));
  const packResult = applyIconPack([
    { name:'Azure Data Factory', tags:'data factory,adf,azure,integration',
      svg:'<svg viewBox="0 0 24 24"><path fill="#0f6cbd" d="M3 3h18v18H3z"/></svg>' },
    { name:'Broken entry', svg:'not an svg' },
    { name:'', svg:'<svg></svg>' }
  ]);
  ok('an imported pack joins the same search',
     packResult === 1 &&
     iconSearch('data factory').some(e => e.n === 'Azure Data Factory') &&
     !!localStorage.getItem(PACK_KEY));
  const adf = iconByName('Azure Data Factory');
  ok('imported icons keep their own colours',
     !!adf && !!adf.src && iconTinted(adf) === false &&
     iconByName('Broken entry') === null);
  S.selNodes = [box.id];
  placeIcon(adf);
  render();
  ok('an imported icon lands as a colour logo',
     box.logo === adf.src && box.mono !== true &&
     !!stage.querySelector(`g.node[data-id="${box.id}"] image[data-role="logo"]`));
  delete box.logo;
  IMPORTED = [];
  loadIconPack();
  ok('a stored pack comes back on the next load',
     !!iconByName('Azure Data Factory'));
  applyIconPack([
    { name:'Mine', tags:'mine', svg:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16v16H4z"/></svg>' }
  ]);
  ok('an imported glyph that says currentColor still tints',
     iconTinted(iconByName('Mine')) === true);
  ok('the file menu offers the import and its removal',
     !!document.querySelector('[data-x="icons-import"]') &&
     !!document.querySelector('[data-x="icons-clear"]'));
  clearImportedIcons();
  ok('the imported pack can be removed again',
     !iconSearch('data factory').some(e => e.n === 'Azure Data Factory') &&
     !iconByName('Mine') && !localStorage.getItem(PACK_KEY));
  render();

  ok('the twelve state glyphs answer plain outcome words',
     STATES.length === 12 &&
     ['success','error','warning','info','question','blocked','retry','bug','alert',
      'down','saturated','stale'].every(w => !!iconByName(w)) &&
     iconSearch('failed').some(e => e.n === 'Error') &&
     iconSearch('reload').some(e => e.n === 'Retry') &&
     iconSearch('overloaded').some(e => e.n === 'Saturated') &&
     iconSearch('offline').some(e => e.n === 'Down') &&
     iconSearch('freshness').some(e => e.n === 'Stale') &&
     STATES.every(s => s.d.includes('stroke="currentColor"')));

  S.selNodes = [];
  const tileCount = nodes.length;
  placeIcon(iconByName('Success'));
  const tileNode = nodes[nodes.length-1];
  ok('a state icon with no selection lands as a tile',
     nodes.length === tileCount + 1 && tileNode.kind === 'tile' &&
     tileNode.mono === true && tileNode.logo.startsWith('data:image/svg+xml'));
  render();
  const tileRect = stage.querySelector(`g.node[data-id="${tileNode.id}"] rect[data-role="tile"]`);
  ok('a tile draws one filled square with no outline',
     !!tileRect && tileRect.getAttribute('stroke') === 'none' &&
     tileRect.getAttribute('fill') === tileHue(tileNode) &&
     ACCENTS.includes(tileRect.getAttribute('fill')));
  ok('the tile glyph paints white on its hue',
     (() => {
       const p = stage.querySelector(`g.node[data-id="${tileNode.id}"] ` +
         '[data-role="logo"] path');
       return !!p && p.getAttribute('stroke') === '#FFFFFF';
     })());
  ok('the same icon keeps the same hue, other icons move',
     (() => {
       const a = tileHue({ id:'x1', logo:iconDataUri(iconByName('Success')) });
       const b = tileHue({ id:'x2', logo:iconDataUri(iconByName('Success')) });
       const c = tileHue({ id:'x3', logo:iconDataUri(iconByName('Kafka')) });
       return a === b && a !== c;
     })());
  ok('a state tile wears its semantic hue',
     tileHue(tileNode) === '#099268' &&
     tileHue({ id:'x4', logo:iconDataUri(iconByName('Error')) }) === '#E03131' &&
     TILE_HUES.every(c => hexToOklch(c).L < 0.72));
  const loopbar = document.getElementById('loopbar');
  const animBtns = Array.from(document.querySelectorAll('#loopbar button[data-anim]'));
  nodes.push({ id:'animT', kind:'tile', title:'Build', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:900, y:620, w:96, h:130, anim:'loading' });
  S.selNodes = ['animT']; S.selLinks = []; render();
  ok('an anim tile draws a loop in place of a glyph',
     (() => {
       const g = stage.querySelector('g.node[data-id="animT"] [data-role="anim"]');
       if (!g) return false;
       const loops = Array.from(g.getElementsByTagName('*'))
         .some(el => /^animate/i.test(el.tagName));
       return loops && !g.parentNode.querySelector('[data-role="logo"]');
     })());
  ok('loops get their own strip beside the tile',
     animBtns.length === ANIMS.length &&
     loopbar.style.display === 'flex' &&
     document.querySelectorAll('#shaper button[data-anim]').length === 0 &&
     animBtns.every(b => b.style.display !== 'none') &&
     animBtns.filter(b => b.getAttribute('aria-pressed') === 'true')
       .map(b => b.dataset.anim).join() === 'loading');
  ok('loops sit compact in their own floating bar',
     getComputedStyle(loopbar).position === 'fixed' &&
     animBtns.every(b => getComputedStyle(b).width === '26px') &&
     !document.querySelector('#shaper button[data-anim]'));
  ok('a tile shows that strip alone, with no shape bar beside it',
     loopbar.style.display === 'flex' &&
     document.getElementById('shaper').style.display === 'none');
  animBtns[1].click();
  ok('pressing another loop moves it', byId('animT').anim === 'progress');
  animBtns[1].click();
  ok('pressing the loop again stops it', !byId('animT').anim);
  animBtns[1].click();
  const speedBtns = Array.from(
    document.querySelectorAll('#loopbar button[data-speed]'));
  const speedBtn = id => speedBtns.find(b => b.dataset.speed === id);
  ok('the stepper waits for a running tile before it shows',
     speedBtns.length === 2 &&
     speedBtns.every(b => b.style.display === ''));
  speedBtn('faster').click();
  ok('faster steps the tile up one tempo',
     byId('animT').speed === 1.5 && speedBtn('faster').classList.contains('tempo'));
  speedBtn('faster').click();
  ok('faster again doubles the loop', byId('animT').speed === 2);
  speedBtn('slower').click();
  speedBtn('slower').click();
  ok('slower walks back to the loop’s own tempo and forgets the prop',
     byId('animT').speed === undefined);
  speedBtn('slower').click();
  speedBtn('slower').click();
  speedBtn('slower').click();
  ok('the slowest tempo stops the slower button',
     byId('animT').speed === 0.25 && speedBtn('slower').disabled === true &&
     speedBtn('faster').disabled === false);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'>' }));
  ok('the > key speeds the selected loop up', byId('animT').speed === 0.5);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'<' }));
  ok('the < key slows it back down', byId('animT').speed === 0.25);
  delete byId('animT').speed;
  S.selNodes = []; S.selLinks = [];
  nodes = nodes.filter(n => n.id !== 'animT'); render();
  nodes.push({ id:'noanim', kind:'box', title:'Plain', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:900, y:820, w:180, h:100 });
  S.selNodes = ['noanim']; render();
  ok('a selected card hides the strip and brings the shape bar back',
     loopbar.style.display === 'none' &&
     document.getElementById('shaper').style.display === 'flex');
  S.selNodes = [];
  nodes = nodes.filter(n => n.id !== 'noanim'); render();

  const loopTiles = Array.from(
    document.getElementById('icon-grid').querySelectorAll('.icon-tile.loop'));
  ok('the picker offers the loops like any other glyph',
     loopTiles.length === ANIMS.length &&
     loopTiles.every(b => b.className.includes('loop')));
  const loopCount = nodes.length;
  loopTiles[0].click();
  const looped = nodes[nodes.length-1];
  ok('clicking a loop lays down a running tile',
     nodes.length === loopCount + 1 && looped.kind === 'tile' &&
     looped.anim === 'loading' && looped.title === 'Loading');
  loopTiles[4].click();
  ok('clicking another loop moves it on the same tile',
     looped.anim === 'heartbeat' && nodes.length === loopCount + 1);
  loopTiles[4].click();
  ok('clicking it again stops the loop', !looped.anim);
  S.selNodes = [looped.id]; render();
  animBtns[0].click();
  ok('the picker and the shape bar drive the same field',
     looped.anim === 'loading');
  S.selNodes = []; nodes = nodes.filter(n => n.id !== looped.id); render();
  const iconChips = () => Array.from(document.querySelectorAll('#icon-chips .icon-chip'));
  const iconChip = label => iconChips().find(b => b.textContent === label);
  ok('the picker offers a chip per icon section',
     iconChips().map(b => b.textContent).join() ===
       'All,Plumbing,Status,Loops,Pack');
  iconChip('Plumbing').click();
  ok('a chip scopes the grid to its own section',
     iconGrid.querySelectorAll('.icon-tile').length === ROLE_ICONS.length &&
     iconGrid.querySelector('.icon-section').textContent === 'Plumbing' &&
     !Array.from(iconGrid.querySelectorAll('.icon-tile'))
       .some(t => /Loading|Success/.test(t.textContent)));
  iconFilterEl.value = 'kafka';
  iconFilterEl.dispatchEvent(new Event('input'));
  ok('search stays inside the chosen chip',
     iconGrid.querySelectorAll('.icon-tile').length === 0);
  iconFilterEl.value = '';
  iconFilterEl.dispatchEvent(new Event('input'));
  iconChip('Loops').click();
  ok('the Loops chip shows exactly the loops',
     iconGrid.querySelectorAll('.icon-tile').length === LOOPS.length);
  iconChip('All').click();
  ok('All brings every glyph back',
     iconGrid.querySelectorAll('.icon-tile').length === LOCAL_ICONS.length);
  iconFilterEl.value = 'loops';
  iconFilterEl.dispatchEvent(new Event('input'));
  ok('typing a section name scopes the grid like its chip',
     iconGroup === 'Loops' && iconFilterEl.value === '' &&
     iconChip('Loops').classList.contains('on') &&
     iconGrid.querySelectorAll('.icon-tile').length === LOOPS.length);
  iconChip('All').click();

  const iconFilterLoops = document.getElementById('icon-filter');
  iconFilterLoops.value = 'spinner';
  iconFilterLoops.dispatchEvent(new Event('input'));
  ok('a loop answers the words people actually search',
     iconSearch('spinner').some(e => e.n === 'Loading') &&
     Array.from(document.getElementById('icon-grid')
       .querySelectorAll('.icon-tile.loop span')).map(s => s.textContent)
       .join().includes('Loading'));
  iconFilterLoops.value = '';
  iconFilterLoops.dispatchEvent(new Event('input'));
  ok('a loop is not a glyph, so icon: cannot grab it',
     iconByName('loading') === null && iconByName('Loading') === null);
  ok('eleven loops, and every one of them animates',
     ANIMS.length === 11 && LOOPS.length === 11 &&
     iconSearch('backpressure').some(e => e.n === 'Throttle') &&
     ANIMS.every(a => {
       const d = animGlyph(a, '#FFFFFF');
       return d.length > 40 && d.includes('repeatCount="indefinite"');
     }));

  /* ---- multi-bend arrows ---- */
  const bendA = { id:'ba', kind:'box', title:'A', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:100, y:100, w:160, h:90 };
  const bendB = { id:'bb', kind:'box', title:'B', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:700, y:420, w:160, h:90 };
  const cornerPath = route(bendA, bendB,
    [{ x:400, y:150 }, { x:250, y:320 }, { x:600, y:250 }], null);
  ok('three bends give one orthogonal path through every corner',
     cornerPath.length >= 8 &&
     cornerPath.every((p, i) => i === 0 ||
       Math.abs(p[0] - cornerPath[i-1][0]) < 0.5 ||
       Math.abs(p[1] - cornerPath[i-1][1]) < 0.5) &&
     [[400,150],[250,320],[600,250]].every(([x, y]) =>
       cornerPath.some(p => Math.abs(p[0] - x) < 0.5 && Math.abs(p[1] - y) < 0.5)));

  /* A step wraps a subgraph in a frame. Frames are not walls, so the arrows
     must take the same path with the step as without it. */
  const keepRouteN = nodes;
  const frA = { id:'fra', kind:'box', title:'A', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:100, y:100, w:160, h:90 };
  const frB = { id:'frb', kind:'box', title:'B', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:700, y:420, w:160, h:90 };
  nodes = [frA, frB];
  const noFramePath = route(frA, frB, null, null);
  nodes = [frA, frB, { id:'fr1', kind:'frame', title:'Step 1', members:['fra','frb'],
    x:60, y:60, w:860, h:520, step:1, color:null, tcolor:null, scolor:null, fs:1 }];
  const withFramePath = route(frA, frB, null, null);
  nodes = keepRouteN;
  ok('a step frame does not reroute the arrows that cross it',
     JSON.stringify(noFramePath) === JSON.stringify(withFramePath));

  const bendsDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, nodes:[bendA, bendB],
    links:[
      { id:'kb', from:'ba', to:'bb', bends:[{x:400,y:150},{x:250,y:320}] },
      { id:'kw', from:'ba', to:'bb', way:{x:320,y:200} },
      { id:'kj', from:'ba', to:'bb', bends:[{x:1,y:2},{x:'no',y:3},null,
        {x:3,y:4},{x:5,y:6},{x:7,y:8},{x:9,y:10},{x:11,y:12},{x:13,y:14},{x:15,y:16}] }
    ] }));
  ok('a document keeps every bend and reads a legacy way as one',
     bendsDoc.links[0].bends.length === 2 && !('way' in bendsDoc.links[0]) &&
     bendsDoc.links[1].bends.length === 1 && bendsDoc.links[1].bends[0].x === 320 &&
     bendsDoc.links[2].bends.length === MAX_BENDS);

  const keepBendN = nodes, keepBendL = links;
  nodes = [JSON.parse(JSON.stringify(bendA)), JSON.parse(JSON.stringify(bendB))];
  links = [{ id:'kd', from:'ba', to:'bb', color:null, motion:null, label:'', bends:[] }];
  S.selNodes = []; S.selLinks = ['kd']; render();
  const addH = handles.find(x => x.kind === 'linkadd');
  ok('a straight run offers a handle to pull a corner out of it', !!addH);
  if (addH){
    drag({ x:addH.x, y:addH.y }, { x:addH.x + 36, y:addH.y - 28 });
    const be = bendsOf(links[0]);
    ok('dragging a run commits a corner there',
       be.length === 1 && Math.abs(be[0].x - (addH.x + 36)) < 3 &&
       Math.abs(be[0].y - (addH.y - 28)) < 3);
    render();
    const bendH = handles.find(x => x.kind === 'linkway');
    ok('a committed corner gets its own handle', !!bendH && bendH.index === 0);
    if (bendH){
      drag({ x:bendH.x, y:bendH.y }, { x:bendH.x - 30, y:bendH.y - 22 });
      ok('dragging a corner moves it',
         Math.abs(bendsOf(links[0])[0].x - (bendH.x - 30)) < 3);
      render();
      const againH = handles.find(x => x.kind === 'linkway');
      if (againH){
        send('pointerdown', { x:againH.x, y:againH.y });
        send('pointerup', { x:againH.x, y:againH.y });
        send('pointerdown', { x:againH.x, y:againH.y });
        send('pointerup', { x:againH.x, y:againH.y });
        ok('clicking a corner twice removes it', bendsOf(links[0]).length === 0);
      } else ok('clicking a corner twice removes it', false);
    }
  }
  S.selNodes = []; S.selLinks = [];
  nodes = keepBendN; links = keepBendL; render();

  const bendText = textDoc('card A\ncard B\nA -> B:\n  bend: 300 120\n  bend: 300 260');
  ok('the text format bends an arrow',
     bendText.links[0].bends.length === 2 && bendText.links[0].bends[1].y === 260);
  let bendBad = '';
  try { parseText('card A\ncard B\nA -> B:\n  bend: 300'); } catch (e){ bendBad = e.message; }
  ok('a bend that is not two numbers fails loudly', /two numbers/.test(bendBad));

  tileNode.color = '#E03131';
  tileNode.tint = true;
  render();
  ok('an explicit colour wins, and tint softens it',
     (() => {
       const r = stage.querySelector(`g.node[data-id="${tileNode.id}"] rect[data-role="tile"]`);
       const p = stage.querySelector(`g.node[data-id="${tileNode.id}"] ` +
         '[data-role="logo"] path');
       return !!r && r.getAttribute('fill') === pastel('#E03131') &&
         !!p && p.getAttribute('stroke') === '#E03131';
     })());
  delete tileNode.tint;
  delete tileNode.color;
  nodes.pop(); S.selNodes = []; render();

  const tileDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'tl1', kind:'tile', x:0, y:0, w:96, h:96, tint:true,
      logo:iconDataUri(iconByName('Warning')) }] }));
  ok('a tile survives the document round trip',
     tileDoc.nodes[0].kind === 'tile' && tileDoc.nodes[0].tint === true &&
     !!tileDoc.nodes[0].logo && !('mono' in tileDoc.nodes[0]));
  const tileText = textDoc('card A\ntile S3:\n  icon: s3\nA -> S3');
  ok('the text format draws a tile',
     tileText.nodes.some(n => n.kind === 'tile' && n.id === 's3') &&
     parseText('tile S3').shapes[0].kind === 'tile');

  const animDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'an1', kind:'tile', x:0, y:0, w:96, h:96, anim:'loading' },
      { id:'an2', kind:'tile', x:0, y:0, w:96, h:96, anim:'spinning' }] }));
  ok('a document keeps a known anim and drops an unknown one',
     animDoc.nodes[0].anim === 'loading' && !('anim' in animDoc.nodes[1]));
  const speedDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'sp1', kind:'tile', x:0, y:0, w:96, h:96, anim:'poll', speed:2 },
      { id:'sp2', kind:'tile', x:0, y:0, w:96, h:96, anim:'poll', speed:99 }] }));
  ok('a document keeps a sane tempo and drops an absurd one',
     speedDoc.nodes[0].speed === 2 && !('speed' in speedDoc.nodes[1]));
  ok('the text format animates a tile',
     textDoc('tile Build:\n  anim: typing').nodes[0].anim === 'typing');
  ok('the text format sets a loop’s tempo',
     textDoc('tile Backfill:\n  anim: progress\n  speed: 0.5').nodes[0].speed === 0.5 &&
     textDoc('tile Live:\n  anim: heartbeat\n  speed: 2').nodes[0].speed === 2);
  ok('the tempo divides the loop’s own duration',
     animGlyph('poll', '#FFFFFF', 2).includes('dur="1.50s"') &&
     animGlyph('poll', '#FFFFFF', 0.5).includes('dur="6.00s"') &&
     animGlyph('poll', '#FFFFFF').includes('dur="3.00s"'));
  let speedCard = '';
  try { parseText('card A:\n  speed: 2'); } catch (e){ speedCard = e.message; }
  ok('speed on a card fails and names the tile', /speed is for tiles/.test(speedCard));
  let speedValue = '';
  try { parseText('tile A:\n  anim: poll\n  speed: 9'); } catch (e){ speedValue = e.message; }
  ok('a speed outside the range says what fits',
     /0\.25 to 4/.test(speedValue));
  let animCard = '';
  try { parseText('card A:\n  anim: typing'); } catch (e){ animCard = e.message; }
  ok('anim on a card fails and names the tile', /anim is for tiles/.test(animCard));
  let animValue = '';
  try { parseText('tile A:\n  anim: spin'); } catch (e){ animValue = e.message; }
  ok('an unknown anim lists the ones that exist',
     /loading, progress, typing, uploading, heartbeat/.test(animValue));

  ok('redrawn role glyphs answer vendor service names',
     iconSearch('s3').some(e => e.n === 'Object storage') &&
     iconSearch('blob storage').some(e => e.n === 'Object storage') &&
     iconSearch('redshift').some(e => e.n === 'Data warehouse') &&
     iconSearch('oracle autonomous database').some(e => e.n === 'Data warehouse') &&
     iconSearch('azure data factory').some(e => e.n === 'ETL service') &&
     iconSearch('azure event hubs').some(e => e.n === 'Event bus') &&
     iconSearch('azure key vault').some(e => e.n === 'Key vault') &&
     iconSearch('azure synapse analytics').some(e => e.n === 'Data warehouse') &&
     CONCEPTS.length >= 30 &&
     CONCEPTS.every(c => c.d.includes('stroke="currentColor"')) &&
     HUGEICONS.every(c => c.d.includes('stroke="currentColor"')));
  const zoneText = textDoc('zone R us-east-1:\n  band: true\n  card A');
  const zoneSel = textDoc('zone R:\n  solid: true\n  fill: "#099268"\n  card A');
  ok('zones take band, solid and fill from the text format',
     zoneText.nodes[0].band === true && zoneSel.nodes[0].solid === true &&
     zoneSel.nodes[0].fill === '#099268');
  let zoneBad = 0;
  try { parseText('zone R:\n  tilt: true\n  card A'); }
  catch (e){ zoneBad = /zones take/.test(e.message) ? 1 : 0; }
  ok('unknown zone props still fail loudly', zoneBad === 1);

  const stackedText = textDoc('card Workers:\n  stacked: true\n' +
    'zone Pool:\n  stacked: true\n  card A');
  const stackedDoc = parseDoc(JSON.stringify(stackedText));
  const stackedBack = docToText(stackedDoc).text;
  ok('stacked survives the text format and trust boundary',
     stackedDoc.nodes.find(n => n.id === 'workers').stacked === true &&
     stackedDoc.nodes.find(n => n.id === 'pool').stacked === true);
  ok('stacked round-trips back to text',
     /card Workers:\n  stacked: true\n/.test(stackedBack) &&
     /zone Pool:\n  stacked: true\n/.test(stackedBack));
  let stackedBad = '';
  try { parseText('card A:\n  stacked: maybe'); } catch (e){ stackedBad = e.message; }
  ok('stacked must be true or false', /stacked is true or false/.test(stackedBad));
  const stackedKeepN = nodes, stackedKeepL = links;
  nodes = stackedDoc.nodes; links = stackedDoc.links; render();
  const stackedBacks = stage.querySelectorAll('[data-role="stacked-back"]').length;
  ok('a stacked shape draws two cards behind it', stackedBacks === 4);
  nodes = stackedKeepN; links = stackedKeepL; render();

  const portText = textDoc('card API\ncard DB\nAPI -> DB: reads\n' +
    '  proto: HTTPS\n  host: api.example.com');
  const portDoc = parseDoc(JSON.stringify(portText));
  const portLink = portDoc.links[0];
  ok('arrows take proto and host as link props',
     portLink.label === 'reads' && portLink.proto === 'HTTPS' &&
     portLink.host === 'api.example.com');
  const portBack = docToText(portDoc).text;
  ok('proto and host round-trip back to text',
     /proto: HTTPS/.test(portBack) && /host: api\.example\.com/.test(portBack));
  let portBad = '';
  try { parseText('card A\ncard B\nA -> B\n  proto:'); }
  catch (e){ portBad = e.message; }
  ok('a link proto needs a value', /proto needs a value/.test(portBad));
  const portKeepN = nodes, portKeepL = links;
  nodes = portText.nodes; links = portText.links; render();
  const portLabelEl = stage.querySelector('[data-role="label"]');
  const portShown = portLabelEl
    ? Array.from(portLabelEl.querySelectorAll('tspan')).map(x => x.textContent).join(' ')
    : '';
  ok('proto and host show on the arrow label', !!portLabelEl &&
     /reads · HTTPS · api\.example\.com/.test(portShown));
  nodes = portKeepN; links = portKeepL; render();

  const glyphKeepN = nodes, glyphKeepL = links;
  const glyphNames = { frankfurter:'FastAPI', evidence:'BI workspace', usuario:'Identity' };
  const glyphDoc = textDoc('api Frankfurter:\n  icon: fastapi\n' +
    'dashboard Evidence:\n  icon: bi workspace\n' +
    'people Usuario:\n  icon: identity');
  glyphDoc.nodes.forEach(n => {
    const ic = iconByName(glyphNames[n.id]);
    if (ic){ n.logo = iconDataUri(ic); n.mono = true; }
  });
  nodes = glyphDoc.nodes; links = glyphDoc.links; render();
  ok('icons show on api, dashboard and people shapes',
     Object.keys(glyphNames).every(id =>
       !!stage.querySelector(`g.node[data-id="${id}"] [data-role="logo"]`)));
  nodes = glyphKeepN; links = glyphKeepL; render();

  const fitText = textDoc(
    'db Landing:\n  sub: S3-compatible · inmutable · CSV/JSON\n' +
    'dashboard Evidence:\n  sub: Markdown + SQL · npm run dev\n' +
    'card Iconed:\n  icon: pipeline\n  sub: batch · sqlite3 · psycopg · GET\n' +
    'card Pinned:\n  w: 120\n  sub: a long subtitle that stays clipped');
  const fitDb = fitText.nodes.find(n => n.id === 'landing');
  const fitDash = fitText.nodes.find(n => n.id === 'evidence');
  const fitIcon = fitText.nodes.find(n => n.id === 'iconed');
  const fitPinned = fitText.nodes.find(n => n.id === 'pinned');
  ok('long subtitles widen a shape instead of clipping',
     fitDb.w > SIZE.store[0] && fitDash.w > SIZE.dashboard[0] &&
     fitIcon.w > SIZE.box[0] && fitPinned.w === 120 &&
     !wrapLines('S3-compatible · inmutable · CSV/JSON',
       fitDb.w - 26, 15.5, false, 2).join(' ').includes('…') &&
     !wrapLines('Markdown + SQL · npm run dev',
       fitDash.w - 20, 14.5, false, 1).join(' ').includes('…'));

  const cleanDoc = textDoc('style: clean\ntitle: Clean\nsubtitle: lean\n' +
    'theme: data\nzone Work:\n  dir: right\n  card A:\n    icon: success\n' +
    '    sub: hidden note\n  db B:\n    icon: postgres\nB -> A: reads\n' +
    '  proto: HTTPS\n  host: api.example.com');
  const cleanCard = cleanDoc.nodes.find(n => n.id === 'a');
  const cleanHeader = cleanDoc.nodes.find(n => n.kind === 'heading');
  const cleanLink = cleanDoc.links[0];
  ok('clean style gives compact icon-first cards and neutral arrows',
     cleanDoc.nodes.every(n => n.clean === true) &&
     cleanCard.w >= 140 && cleanCard.w <= 260 && cleanCard.h === 104 &&
     cleanHeader.h === 28 && cleanLink.color === null && cleanLink.lw === 1.2);
  const cleanParsed = parseDoc(JSON.stringify(cleanDoc));
  ok('clean style survives the trust boundary',
     cleanParsed.nodes.every(n => n.clean === true));
  ok('clean style round-trips back to text',
     /style: clean/.test(docToText(cleanParsed).text));
  let styleBad = '';
  try { parseText('style: neon'); } catch (e){ styleBad = e.message; }
  ok('an unknown style fails loudly', /style is clean/.test(styleBad));
  const cleanKeepN = nodes, cleanKeepL = links;
  nodes = cleanDoc.nodes; links = cleanDoc.links; render();
  const cleanCards = stage.querySelectorAll('[data-role="clean-card"]').length;
  const cleanSubs = stage.querySelectorAll('[data-role="sub"]').length;
  const cleanMark = stage.querySelector('g.node[data-id="a"] [data-role="note-mark"]');
  const noteTip = document.getElementById('note-tip');
  const cleanZoneRect = stage.querySelector('g.node[data-id="work"] rect');
  const cleanZoneTitle = stage.querySelector('g[data-id="work"] [data-role="title"]');
  ok('clean cards hide subtitles behind a note marker',
     cleanCards === 2 && cleanSubs === 0 && !!cleanMark);
  hoverId = 'a'; render();
  ok('a clean note opens on hover',
     noteTip.classList.contains('on') && noteTip.textContent === 'hidden note');
  hoverId = null; render();
  ok('the note popup hides when nothing needs it', !noteTip.classList.contains('on'));
  S.selNodes = ['a']; render();
  ok('a clean note opens on selection', noteTip.classList.contains('on'));
  ok('the note popup has no default gray accent', !noteTip.style.borderLeft);
  ok('the note popup contrasts with the white cards',
     getComputedStyle(noteTip).backgroundColor === 'rgb(45, 49, 65)');
  S.selNodes = []; render();

  const cleanLinkG = () => stage.querySelector(`g[data-link="${cleanLink.id}"]`);
  const cleanLinkText = g => {
    const el = g && g.querySelector('[data-role="label"]');
    return el ? Array.from(el.querySelectorAll('tspan')).map(x => x.textContent).join(' ')
              : '';
  };
  ok('clean arrows hide their text behind a note marker',
     cleanLinkText(cleanLinkG()) === '' &&
     !cleanLinkG().querySelector('[data-role="label"]') &&
     !!cleanLinkG().querySelector('[data-role="note-mark"]'));
  const cleanRoute = route(byId(cleanLink.from), byId(cleanLink.to),
    bendsOf(cleanLink), cleanLink);
  send('pointermove', midPoint(cleanRoute), cleanLinkG().querySelector('.linkhit'));
  ok('pointing at a clean arrow opens its hover note',
     hoverLinkId === cleanLink.id && noteTip.classList.contains('on'));
  hoverLinkId = null; hoverId = null; render();
  hoverLinkId = cleanLink.id; render();
  ok('a clean arrow opens its label and details on hover',
     noteTip.classList.contains('on') &&
     noteTip.textContent === 'reads\nproto  HTTPS\nhost   api.example.com' &&
     noteTip.classList.contains('is-link') &&
     getComputedStyle(noteTip).backgroundColor === 'rgb(7, 94, 111)' &&
     !!cleanLinkG().querySelector('[data-role="link-hover-halo"]') &&
     !cleanLinkG().querySelector('[data-role="label"]'));
  cleanLink.color = '#4263EB'; render();
  ok('an arrow note takes the arrow colour on its edge',
     /3px solid/.test(noteTip.style.borderLeft));
  cleanLink.color = null; render();
  hoverLinkId = null; render();
  ok('the arrow note hides with its hover', !noteTip.classList.contains('on'));
  S.selLinks = [cleanLink.id]; render();
  ok('a clean arrow opens its note on selection',
     noteTip.classList.contains('on') &&
     /^reads\n/.test(noteTip.textContent) &&
     /proto  HTTPS/.test(noteTip.textContent) &&
     /host   api\.example\.com/.test(noteTip.textContent));
  cleanLink.label = ''; cleanLink.proto = ''; cleanLink.host = '';
  hoverLinkId = cleanLink.id; render();
  ok('an arrow with no text has no note marker or popup',
     !cleanLinkG().querySelector('[data-role="note-mark"]') &&
     !noteTip.classList.contains('on'));
  cleanLink.label = 'reads'; cleanLink.proto = 'HTTPS'; cleanLink.host = 'api.example.com';
  hoverLinkId = null; S.selLinks = []; render();
  const longArrowLabel = 'SELECT two very long table names from the read replica ' +
    'and join them for the nightly curated load';
  cleanLink.label = longArrowLabel; hoverLinkId = cleanLink.id; render();
  ok('a long clean arrow label opens in full on hover',
     noteTip.classList.contains('on') &&
     noteTip.textContent.startsWith(longArrowLabel) &&
     /proto  HTTPS/.test(noteTip.textContent));
  cleanLink.label = 'reads'; hoverLinkId = null; render();
  document.body.classList.add('present'); render();
  ok('present mode keeps clean arrow details visible on the line',
     /reads · HTTPS · api\.example\.com/.test(cleanLinkText(cleanLinkG())) &&
     !cleanLinkG().querySelector('[data-role="note-mark"]'));
  document.body.classList.remove('present'); render();
  const arrowEditUndo = undoStack.length, arrowEditRedo = redoStack.length;
  editLink(cleanLink);
  edTitle.value = 'queries';
  commitEdit();
  ok('editing an arrow label keeps its proto and host',
     cleanLink.label === 'queries' && cleanLink.proto === 'HTTPS' &&
     cleanLink.host === 'api.example.com');
  undoStack.length = arrowEditUndo; redoStack.length = arrowEditRedo;
  cleanLink.label = 'reads'; render();

  ok('clean zones use quiet titles and solid borders',
     !!cleanZoneRect && !cleanZoneRect.getAttribute('stroke-dasharray') &&
     !!cleanZoneTitle && cleanZoneTitle.textContent === 'Work');
  nodes = cleanKeepN; links = cleanKeepL; render();

  const skN = nodes, skL = links;
  const skUndo = undoStack.length, skRedo = redoStack.length, skPaint = S.paint;
  const skNode = { id:'cs1', kind:'store', title:'Store', sub:'note', color:null,
    tcolor:null, scolor:null, fill:null, fs:1, x:100, y:100, w:140, h:104, clean:true };
  nodes = [skNode]; links = []; S.selNodes = ['cs1']; S.selLinks = [];
  S.paint = 'line'; render();
  const csRect = () => stage.querySelector('g.node[data-id="cs1"] [data-role="clean-card"]');
  applyColor('#E03131');
  ok('clean card stroke takes the swatch colour',
     skNode.color === '#E03131' && csRect().getAttribute('stroke') === '#E03131');
  S.paint = 'tint'; applyColor('#099268'); render();
  ok('clean card soft fill takes the swatch tint',
     skNode.fill === '#099268' && skNode.tint === true &&
     csRect().getAttribute('fill') === pastel('#099268'));
  setFillMode('solid'); render();
  ok('clean card solid fill matches the swatch', csRect().getAttribute('fill') === '#099268');
  setStrokeStyle('dashed'); render();
  ok('clean card stroke style applies', csRect().getAttribute('stroke-dasharray') === '6 5');
  setSharp(true); render();
  ok('clean card sharp corners apply', csRect().getAttribute('rx') === '0');
  setStrokeSize('xl'); render();
  ok('clean card stroke width applies', csRect().getAttribute('stroke-width') === '3.4');
  S.paint = 'text'; applyColor('#4263EB'); render();
  const csTitle = stage.querySelector('g.node[data-id="cs1"] [data-role="title"]');
  ok('clean card title colour applies',
     skNode.tcolor === '#4263EB' && !!csTitle &&
     csTitle.getAttribute('fill') === '#4263EB');
  const czNode = { id:'cz1', kind:'zone', title:'Zone', sub:'', color:null,
    tcolor:null, scolor:null, fill:null, fs:1, x:100, y:100, w:300, h:200, clean:true };
  nodes = [czNode]; links = []; S.selNodes = ['cz1']; S.paint = 'tint'; render();
  const czRect = () => stage.querySelector('g.node[data-id="cz1"] rect:not(.ui)');
  applyColor('#E599F7'); render();
  ok('clean zone fill takes a soft tint',
     czNode.fill === '#E599F7' && czNode.tint === true &&
     czRect().getAttribute('fill') === pastel('#E599F7'));
  setFillMode('solid'); render();
  ok('clean zone solid fill matches the swatch', czRect().getAttribute('fill') === '#E599F7');
  const fbNode = { id:'fb1', kind:'store', title:'Store', sub:'', color:null,
    tcolor:null, scolor:null, fill:null, fs:1, x:100, y:100, w:140, h:104,
    clean:true, logo:iconDataUri(iconByName('PostgreSQL')), mono:true };
  nodes = [fbNode]; links = []; S.selNodes = []; S.selLinks = []; render();
  const fbDetached = detachIcon(fbNode);
  render();
  ok('detaching a clean icon leaves no unmovable fallback glyph',
     !!fbDetached && fbNode.iconCleared === true &&
     !stage.querySelector('g.node[data-id="fb1"] [data-role="glyph"]'));
  S.selNodes = ['fb1']; placeIcon(iconByName('PostgreSQL')); render();
  ok('choosing an icon again clears the removed-icon mark',
     !!fbNode.logo && !fbNode.iconCleared);
  nodes = skN; links = skL; S.selNodes = []; S.selLinks = []; S.paint = skPaint;
  undoStack.length = skUndo; redoStack.length = skRedo;
  render(); saveNow(true);

  const npKeepN = nodes, npKeepL = links;
  const npPage = currentPage();
  const npHadClean = npPage.clean;
  const npUndo = undoStack.length, npRedo = redoStack.length;
  nodes = [{ id:'nv1', kind:'box', title:'Native', sub:'note', color:null,
    tcolor:null, scolor:null, fs:1, x:100, y:100, w:160, h:80 }];
  links = []; delete npPage.clean; S.selNodes = []; S.selLinks = [];
  setTool('select', 'draw'); render();
  const styleBtn = document.getElementById('btn-style');
  const styleWidth0 = styleBtn.getBoundingClientRect().width;
  ok('a native page starts classic',
     !pageIsClean() && !!styleBtn &&
     !stage.querySelector('g.node[data-id="nv1"] [data-role="clean-card"]'));
  styleBtn.click(); render();
  const styleWidth1 = styleBtn.getBoundingClientRect().width;
  ok('clean and classic labels keep the top bar from shifting',
     Math.abs(styleWidth1 - styleWidth0) < 1);
  ok('the style button turns a native page clean',
     pageIsClean() && npPage.clean === true && nodes.every(n => n.clean === true) &&
     styleBtn.getAttribute('aria-pressed') === 'true' &&
     styleBtn.querySelector('.hlabel').textContent === 'CLEAN' &&
     !!stage.querySelector('g.node[data-id="nv1"] [data-role="clean-card"]'));
  const npRaw = JSON.parse(contentPayload());
  const npReparsed = parseDoc(JSON.stringify({ format:'yoruma', version:1, ...npRaw }));
  ok('clean page style survives save and restore',
     npReparsed.pages.some(p => p.id === npPage.id && p.clean === true));
  setTool('zone', 'draw');
  drag({ x:500, y:500 }, { x:720, y:660 });
  const nativeZone = nodes[nodes.length-1];
  setTool('box', 'draw');
  drag({ x:820, y:500 }, { x:960, y:560 });
  const nativeBox = nodes[nodes.length-1];
  setTool('select', 'draw'); render();
  ok('native shapes drawn on a clean page inherit clean style',
     nativeZone.kind === 'zone' && nativeZone.clean === true &&
     nativeBox.kind === 'box' && nativeBox.clean === true &&
     !!stage.querySelector(`g.node[data-id="${nativeBox.id}"] [data-role="clean-card"]`));
  styleBtn.click(); render();
  ok('the style button can return to classic',
     !pageIsClean() && !npPage.clean && nodes.every(n => !n.clean) &&
     styleBtn.getAttribute('aria-pressed') === 'false' &&
     styleBtn.querySelector('.hlabel').textContent === 'CLASSIC' &&
     !stage.querySelector('g.node[data-id="nv1"] [data-role="clean-card"]'));
  nodes = npKeepN; links = npKeepL;
  if (npHadClean) npPage.clean = true; else delete npPage.clean;
  syncPage();
  S.selNodes = []; S.selLinks = []; setTool('select', 'draw');
  undoStack.length = npUndo; redoStack.length = npRedo;
  render(); saveNow(true);

  ok('an SVG filename becomes an icon name',
     fileIconName('10128-icon-service-Azure-Synapse-Analytics.svg') ===
       'Azure Synapse Analytics' &&
     fileIconName('azure-data-factory.svg') === 'Azure Data Factory' &&
     fileIconName('.svg') === '');
  const azEntry = entryFromFile('10128-icon-service-Azure-Synapse-Analytics.svg',
    '<svg viewBox="0 0 24 24"><path fill="#0078d4" d="M3 3h18v18H3z"/></svg>');
  ok('a plain SVG file imports with its name and tags',
     !!azEntry && azEntry.n === 'Azure Synapse Analytics' &&
     azEntry.t.includes('synapse') && azEntry.src.startsWith('data:image/svg+xml') &&
     applyIconPack([azEntry]) === 1 &&
     iconSearch('synapse').some(e => e.n === 'Azure Synapse Analytics'));
  clearImportedIcons();
  render();

  ok('brand catalog finds AWS services by short name',
     brandSearch('s3').some(e => e.f === 'aws-s3') &&
     brandSearch('data factory').length === 0 &&
     brandSearch('lambda').some(e => e.f === 'aws-lambda'));
  ok('Enter picks the bundled glyph before a loose brand match',
     iconPickChoice('file').local.n === 'File' &&
     iconPickChoice('cache').local.n === 'Cache' &&
     iconPickChoice('file transfer').local.n === 'File transfer' &&
     iconPickChoice('server').local.n === 'Server' &&
     iconPickChoice('tableau').brand.l === 'Tableau');

  const sendAlt = (type, w) => {
    const q = toScreen(w);
    stage.dispatchEvent(new PointerEvent(type, { bubbles:true, cancelable:true,
      clientX:q.x, clientY:q.y, button:0, buttons: type === 'pointerup' ? 0 : 1,
      pointerId:1, isPrimary:true, pointerType:'mouse', altKey:true }));
  };

  S.selNodes = [box.id]; S.selLinks = []; spotId = null;
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'w' }));
  const spotOn = spotId === box.id &&
    document.querySelectorAll('g.node[data-id="dash"]').length > 0 &&
    stage.querySelector('g.node[data-id="dash"]').classList.contains('dimmed');
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'w' }));
  ok('W focuses one shape and dims the rest', spotOn && spotId === null);

  window.dispatchEvent(new KeyboardEvent('keydown', { key:'w' }));
  const dimFirst = stage.querySelector('g.node[data-id="dash"]').classList.contains('dimmed');
  render();
  const dimAgain = stage.querySelector('g.node[data-id="dash"]').classList.contains('dimmed');
  ok('the dim eases in once and does not re-flash on redraw', dimFirst && !dimAgain);
  spotId = null; render();

  const traceN = nodes, traceL = links;
  const tNode = (id, x) => ({ id, kind:'box', title:id, sub:'', color:null,
    tcolor:null, scolor:null, fill:null, fs:1, x, y:700, w:120, h:80 });
  nodes = [tNode('A', 60), tNode('B', 240), tNode('C', 420),
    tNode('D', 600), tNode('E', 60 + 0)];
  nodes[4].y = 860;
  links = [
    { id:'t1', from:'A', to:'B', label:'', color:null, motion:null, bends:[] },
    { id:'t2', from:'B', to:'C', label:'', color:null, motion:null, bends:[] },
    { id:'t3', from:'A', to:'D', label:'', color:null, motion:null, bends:[] },
    { id:'t4', from:'E', to:'B', label:'', color:null, motion:null, bends:[] },
    { id:'t5', from:'C', to:'A', label:'', color:null, motion:null, bends:[] }
  ];
  const upAll = traceWalk('C', 'up', 0);
  ok('upstream trace follows the chain and skips siblings',
     upAll.nodes.has('C') && upAll.nodes.has('B') && upAll.nodes.has('A') &&
     upAll.nodes.has('E') && !upAll.nodes.has('D'));
  const downAll = traceWalk('A', 'down', 0);
  ok('downstream trace reverses the path',
     downAll.nodes.has('A') && downAll.nodes.has('B') && downAll.nodes.has('C') &&
     downAll.nodes.has('D') && !downAll.nodes.has('E'));
  const upOne = traceWalk('C', 'up', 1);
  ok('trace depth stops at one hop',
     upOne.nodes.has('C') && upOne.nodes.has('B') && !upOne.nodes.has('A'));

  trace = { id:'C', dir:'up', depth:0 };
  render();
  ok('trace dims shapes outside the result',
     !stage.querySelector('g.node[data-id="B"]').classList.contains('dimmed') &&
     stage.querySelector('g.node[data-id="D"]').classList.contains('dimmed'));
  S.selNodes = ['A']; S.selLinks = []; render();
  ok('trace bar appears for one selected shape',
     document.getElementById('tracebar').classList.contains('on'));
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape' }));
  ok('escape clears the trace', trace === null &&
     !stage.querySelector('g.node[data-id="D"]').classList.contains('dimmed'));
  nodes = traceN; links = traceL;
  S.selNodes = []; S.selLinks = [];
  render();

  sendAlt('pointerdown', { x:300, y:900 });
  for (let i = 1; i <= 6; i++) sendAlt('pointermove', { x:300 + i*24, y:900 + (i%2 ? 10 : -6) });
  const laserPath = stage.querySelector('path.laser');
  const laserDrawn = !!laserPath && (laserPath.getAttribute('d') || '').split('L').length > 3;
  ok('option-drag draws a laser stroke', laserDrawn);
  sendAlt('pointerup', { x:444, y:894 });
  const laserGone = !stage.querySelector('path.laser') ||
    stage.querySelector('path.laser').getAttribute('opacity') === '0';
  ok('the laser fades out on release', laserGone && spotId === null);

  const selBefore = S.selNodes.slice();
  send('pointerdown', { x:box.x + box.w/2, y:box.y + box.h/2 });
  send('pointerup', { x:box.x + box.w/2, y:box.y + box.h/2 });
  ok('a plain drag still selects, not lasers',
     !stage.querySelector('path.laser') && S.selNodes.length === 1);
  S.selNodes = selBefore; render();

  S.selNodes = []; S.selLinks = []; render();
  setTool('box', 'draw'); S.sticky = false;
  const stickBefore = new Set(nodes.map(n => n.id));
  const stickSel = S.selNodes.slice();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'r' }));
  drag({x:1250,y:640},{x:1370,y:700});
  drag({x:1250,y:760},{x:1370,y:820});
  const stickMade = nodes.filter(n => !stickBefore.has(n.id)).length;
  const stickKept = S.sticky === true && stickMade === 2 && S.tool === 'box';
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'r' }));
  drag({x:1250,y:880},{x:1370,y:940});
  const stickMadeAll = nodes.filter(n => !stickBefore.has(n.id)).length;
  ok('pressing a tool key twice keeps it armed for more shapes',
     stickKept && S.sticky === false && S.tool === 'select' && stickMadeAll === 3);
  nodes = nodes.filter(n => stickBefore.has(n.id));
  S.selNodes = stickSel; S.sticky = false; document.body.dataset.sticky = '0';
  setTool('select', 'draw'); render();

  const dashNode = { id:'dd1', kind:'box', title:'AZ', sub:'', color:'#657486', tcolor:null,
    scolor:null, fs:1, dash:true, x:60, y:520, w:200, h:120 };
  nodes.push(dashNode); render();
  const dRect = stage.querySelector('g.node[data-id="dd1"] rect');
  ok('a plain shape can take a dashed outline',
     !!dRect && dRect.getAttribute('stroke-dasharray') === '6 5');
  const dashDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'d1', kind:'box', x:0, y:0, w:10, h:10, dash:true }] }));
  ok('the dashed flag survives the document and the text format',
     dashDoc.nodes[0].dash === true &&
     textDoc('card A:\n  dash: true\ncard B\nA -> B').nodes[0].dash === true);
  nodes.pop();

  S.selNodes = [box.id]; S.selLinks = []; render();
  setTool('laser');
  send('pointerdown', { x:200, y:1900 });
  send('pointermove', { x:280, y:1930 });
  send('pointerup', { x:280, y:1930 });
  const laserTool = stage.querySelector('path.laser');
  ok('the laser tool draws a stroke that fades on release',
     !!laserTool && laserTool.getAttribute('opacity') === '0');

  setTool('pen');
  send('pointerdown', { x:200, y:1960 });
  send('pointermove', { x:300, y:1985 });
  send('pointerup', { x:300, y:1985 });
  const inkForErase = stage.querySelector('path.ink');
  setTool('eraser');
  send('pointerdown', { x:250, y:1972 });
  send('pointerup', { x:250, y:1972 });
  ok('the eraser wipes the ink it passes over',
     !!inkForErase && !stage.querySelector('path.ink'));

  const erasable = { id:'er1', kind:'box', title:'gone', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:2000, y:2000, w:120, h:80 };
  nodes.push(erasable); render();
  setTool('eraser');
  send('pointerdown', { x:2060, y:2040 });
  send('pointerup', { x:2060, y:2040 });
  ok('the eraser deletes a shape under the pointer', !byId('er1'));
  const redoSafe = undoStack.length;
  setTool('select', 'draw'); render();
  ok('the deletion is on the undo stack', redoSafe > 0);

  ok('the draw grid stays a square block of tools',
     document.querySelectorAll('#tools button').length % 4 === 0);

  const headerIcons = ['btn-image','btn-motion','btn-style','btn-steps','btn-present','btn-demo','btn-file']
    .every(id => !!document.querySelector('#' + id + ' svg.hico'));
  ok('every top-bar action carries its own glyph', headerIcons);

  const drawOnly = Array.from(document.querySelectorAll('#tools button'))
    .every(b => DRAW.some(t => t.id === b.dataset.tool));
  const shapesUnderIcons = document.querySelectorAll('#shape-tools button').length === DATA.length;
  ok('draw holds the drawing tools and the data shapes live under Icons',
     drawOnly && shapesUnderIcons);

  const drawOpen = document.getElementById('sect-draw').open;
  const iconsOpen = document.getElementById('sect-icons').open;
  const blocksOpen = document.getElementById('sect-blocks').open;
  ok('the sidebar opens with drawing, icons and blocks visible',
     drawOpen && iconsOpen && blocksOpen);

  const iconsSect = document.getElementById('sect-icons');
  iconsSect.open = true;
  iconsSect.dispatchEvent(new Event('toggle'));
  const savedShut = JSON.parse(localStorage.getItem('yoruma.sidebar.v1') || '{}');
  iconsSect.open = false;
  iconsSect.dispatchEvent(new Event('toggle'));
  ok('a collapsed section remembers itself for the next visit',
     savedShut['sect-icons'] === true &&
     JSON.parse(localStorage.getItem('yoruma.sidebar.v1'))['sect-icons'] === false);
  iconsSect.open = true;
  iconsSect.dispatchEvent(new Event('toggle'));

  setTool('select', 'draw');
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'d' }));
  const shapeKeyed = S.tool === 'store' &&
    document.querySelector('#shape-tools button[data-tool="store"]').classList.contains('on');
  setTool('select', 'draw');
  ok('a shape shortcut lights its button in the Icons section', shapeKeyed);

  S.selNodes = []; S.selLinks = []; render();
  setTool('box', 'draw');
  drag({x:1250, y:2140}, {x:1370, y:2200});
  const fresh = nodes[nodes.length-1];
  ok('drawing a shape no longer opens the text editor', editing === null);
  S.selNodes = [fresh.id]; S.selLinks = [];
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Enter' }));
  const enterEdits = editing === fresh.id;
  commitEdit();
  S.selNodes = []; render();
  ok('Enter opens the editor for the selected shape', enterEdits);
  ok('new shapes take the current stroke defaults',
     fresh.stroke === S.stroke && fresh.sw === S.sw);

  S.selNodes = [fresh.id]; S.selLinks = [];
  document.querySelector('#stroke-segs button[data-stroke="dotted"]').click();
  const widthSegsClick = k =>
    document.querySelector(`#width-segs button[data-size="${k}"]`).click();
  const shapeRect = id => {
    const g = stage.querySelector(`g.node[data-id="${id}"]`);
    return g && Array.from(g.querySelectorAll('rect'))
      .find(r => !r.classList.contains('ui'));
  };
  const dottedRect = shapeRect(fresh.id);
  const edgeRound = document.querySelector('#edge-segs button[data-sharp="0"]');
  ok('the stroke row dots the outline',
     byId(fresh.id).stroke === 'dotted' &&
     dottedRect.getAttribute('stroke-dasharray') === '2 3');
  document.querySelector('#edge-segs button[data-sharp="1"]').click();
  ok('the edges row sharpens the corners',
     byId(fresh.id).sharp === true &&
     shapeRect(fresh.id).getAttribute('rx') === '0');
  document.querySelector('#width-segs button[data-size="xl"]').click();
  const solidFill = { id:'sf1', kind:'box', title:'', sub:'', color:'#1D1D1D', tint:true,
    tcolor:null, scolor:null, fs:1, fillmode:'solid', x:0, y:0, w:120, h:80 };
  nodes.push(solidFill); render();
  const sfRect = shapeRect('sf1');
  ok('a solid fill uses the colour at full strength',
     sfRect.getAttribute('fill') === '#1D1D1D');
  nodes.pop();

  ok('a tint keeps its hue instead of washing into the grey paper',
     pastel('#846358') === '#f5e1db' && pastel('#1D1D1D') === '#e6e6e6' &&
     pastel('#D6336C') === '#fcdde3' && /^#[0-9a-f]{6}$/.test(pastel('#08829C')));

  ok('the width row thickens the outline',
     byId(fresh.id).sw === 3.4 &&
     shapeRect(fresh.id).getAttribute('stroke-width') === '3.4');

  S.selNodes = [fresh.id]; S.selLinks = [];
  widthSegsClick('s');
  const thin = byId(fresh.id).sw;
  widthSegsClick('m');
  ok('S and M are visually different widths', thin === 0.6 && byId(fresh.id).sw === 1.2);
  S.selNodes = []; render();

  ok('drawing ink keeps it across a re-render',
     (() => {
       setTool('pen');
       send('pointerdown', { x:200, y:2300 });
       send('pointermove', { x:280, y:2320 });
       send('pointerup', { x:280, y:2320 });
       const before = stage.querySelectorAll('path.ink').length;
       render();
       const after = stage.querySelectorAll('path.ink').length;
       S.selNodes = [fresh.id]; render();
       const afterSel = stage.querySelectorAll('path.ink').length;
       inked = []; render();
       setTool('select', 'draw');
       return before === 1 && after === 1 && afterSel === 1;
     })());

  const freeArrow = { id:'ra1', kind:'arrow', title:'', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:100, y:2400, w:200, h:0, flip:false, rev:true };
  nodes.push(freeArrow); render();
  const raLine = stage.querySelector('g.node[data-id="ra1"] line');
  ok('a free arrow dragged right-to-left keeps its head on the left',
     !!raLine && raLine.getAttribute('marker-end') === 'none' &&
     /^url\(#ar/.test(raLine.getAttribute('marker-start') || ''));
  nodes.pop(); render();

  window.dispatchEvent(new KeyboardEvent('keydown', { key:'G', shiftKey:true }));
  ok('Shift+G picks the governance shape behind the heading',
     S.tool === 'shield');
  setTool('select', 'draw'); render();

  ok('ink is remembered across a reload',
     (() => {
       setTool('pen');
       send('pointerdown', { x:200, y:2450 });
       send('pointermove', { x:260, y:2470 });
       send('pointerup', { x:260, y:2470 });
       const raw = localStorage.getItem(INK_KEY);
       inked = []; render();
       loadInk(); render();
       const back = stage.querySelectorAll('path.ink').length;
       inked = []; localStorage.removeItem(INK_KEY);
       setTool('select', 'draw'); render();
       return !!raw && back === 1;
     })());

  const styledDoc = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'st1', kind:'box', x:0, y:0, w:10, h:10, stroke:'dotted', sharp:true, sw:2 }] }));
  ok('stroke, edges and width survive the document',
     styledDoc.nodes[0].stroke === 'dotted' && styledDoc.nodes[0].sharp === true &&
     styledDoc.nodes[0].sw === 2);
  ok('and the text format',
     (() => {
       const n = textDoc('card A:\n  stroke: dashed\n  sharp: true\n  size: l\ncard B\nA -> B').nodes[0];
       return n.stroke === 'dashed' && n.sharp === true && n.sw === 2.2;
     })());
  nodes = nodes.filter(n => n.id !== fresh.id);
  S.selNodes = []; S.selLinks = []; setTool('select', 'draw'); render();

  const frontBtn = document.querySelector('#shaper button[data-order="front"]');
  const backBtn = document.querySelector('#shaper button[data-order="back"]');
  ok('the shape bar carries bring-to-front and send-to-back', !!frontBtn && !!backBtn);
  S.selNodes = [box.id]; render();
  document.querySelector('#shaper button[data-order="front"]').click();
  const onTop = nodes.indexOf(byId(box.id)) === nodes.length - 1;
  backBtn.click();
  const atBack = nodes.indexOf(byId(box.id)) === 0;
  ok('send to back and bring to front reorder the stack', onTop && atBack);
  S.selNodes = [box.id]; render();
  ok('no dashed toggle in the shape bar, no zone morph',
     !document.querySelector('#shaper button[data-dash="1"]') &&
     !Array.from(document.querySelectorAll('#shaper button'))
       .some(b => b.dataset.kind === 'zone'));

  setTool('pen');
  send('pointerdown', { x:200, y:1800 });
  send('pointermove', { x:260, y:1830 });
  send('pointermove', { x:320, y:1800 });
  send('pointerup', { x:320, y:1800 });
  const inkStroke = stage.querySelector('path.ink');
  ok('the pen keeps ink on the canvas', !!inkStroke && S.tool === 'pen' &&
     (inkStroke.getAttribute('d') || '').split('L').length >= 2);
  send('pointerdown', { x:200, y:1860 });
  send('pointermove', { x:280, y:1880 });
  send('pointerup', { x:280, y:1880 });
  ok('a second stroke is a second path',
     stage.querySelectorAll('path.ink').length === 2);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape' }));
  ok('Escape clears the ink', !stage.querySelector('path.ink'));
  setTool('select', 'draw');

  nodes.push({ id:'sd1', kind:'frame', title:'S1', members:[box.id], step:1,
    x:0, y:0, w:1, h:1 });
  renderStepsMenu();
  const asideEl = document.querySelector('aside');
  const wasShown = getComputedStyle(asideEl).display !== 'none';
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'.', metaKey:true }));
  const hid = getComputedStyle(asideEl).display === 'none' && S.panel === false;
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'.', metaKey:true }));
  ok('the left panel hides and comes back',
     wasShown && hid && S.panel === true &&
     getComputedStyle(asideEl).display !== 'none' &&
     !!document.getElementById('btn-panel'));

  const keepPageId = pageId, keepPageObj = pageById(pageId);
  const mainIds = nodes.map(n => n.id).join();
  addPage('Invoices');
  ok('a new page starts empty and takes over',
     nodes.length === 0 && pages.length === 2 && pageId !== keepPageId &&
     document.querySelectorAll('#pages .page-tab').length === 2);
  const pageOrder = pages.map(p => p.id).join();
  const openPage = pageId;
  movePageBy(pageId, -1);
  ok('page reorder moves the tab and keeps the open page',
     pageId === openPage && pages.map(p => p.id).join() !== pageOrder);
  movePageBy(pageId, 1);
  const thirdPage = { id:'tmpPage', name:'Third', nodes:[], links:[], view:null };
  pages.push(thirdPage);
  const order3 = pages.map(p => p.id);
  movePage(order3[1], order3[2]);
  ok('dropping a page on a later tab moves it forward',
     pages.map(p => p.id).join() === [order3[0], order3[2], order3[1]].join());
  movePage(order3[1], order3[2]);
  pages = pages.filter(p => p.id !== 'tmpPage');
  nodes.push({ id:'ip1', kind:'box', title:'Invoice', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:100, y:100, w:180, h:100 });
  render(); saveNow(true);
  switchPage(keepPageId);
  ok('pages keep their own shapes',
     nodes.map(n => n.id).join() === mainIds && !nodes.some(n => n.id === 'ip1'));
  const savedPages = JSON.parse(localStorage.getItem(KEY));
  ok('pagination is autosaved',
     Array.isArray(savedPages.pages) && savedPages.pages.length === 2 &&
     savedPages.pages.some(p => p.nodes.some(n => n.id === 'ip1')));
  const pageDoc = parseDoc(docJSON());
  ok('pages survive the document round-trip',
     pageDoc.pages.length === 2 && pageDoc.page === pageId &&
     pageDoc.pages.some(p => p.nodes.some(n => n.id === 'ip1')));

  /* Undo is history of one page. Switching pages must not carry it over: an
     undo in the open page used to restore the other page's shapes into it, and
     autosave then persisted the mix. */
  const undoPage = pageId;
  const undoNodes = nodes, undoLinks = links;
  const undoIds = nodes.map(n => n.id).join();
  snapshot();
  const undoShape = { id:'undoA1', kind:'box', title:'Undo A', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:100, y:600, w:180, h:100 };
  nodes.push(undoShape);
  switchPage(openPage);
  const otherIds = nodes.map(n => n.id).join();
  undo();
  ok('undo on another page leaves that page alone',
     pageId === openPage && nodes.map(n => n.id).join() === otherIds);
  redo();
  ok('redo on another page leaves that page alone',
     pageId === openPage && nodes.map(n => n.id).join() === otherIds);
  switchPage(undoPage);
  ok('the page that recorded the undo keeps its own shapes',
     pageId === undoPage && nodes.some(n => n.id === 'undoA1'));
  ok('the other page was not overwritten',
     pageById(openPage).nodes.map(n => n.id).join() === otherIds);
  undo();
  ok('undo still undoes the page it belongs to',
     pageId === undoPage && nodes.map(n => n.id).join() === undoIds);
  addPage('Undo new');
  const borrowedPage = pageId;
  undo();
  ok('a new page borrows no undo history',
     pageId === borrowedPage && nodes.length === 0);
  deletePage(borrowedPage);
  ok('deleting that page returns to the one holding history', pageId === undoPage);

  /* Undo swaps the node array for fresh objects; put the page back exactly as
     the rest of the suite holds it, or later tests read stale shapes. */
  const undoAt = undoNodes.indexOf(undoShape);
  if (undoAt >= 0) undoNodes.splice(undoAt, 1);
  nodes = undoNodes; links = undoLinks;
  const undoPageObj = pageById(undoPage);
  undoPageObj.nodes = undoNodes;
  undoPageObj.links = undoLinks;
  render(); saveNow(true);

  /* Opening a saved file replaces the whole document, so every page in the
     file comes back — not only the page that was open when it was saved. */
  const openPages = pages, openPageId = pageId;
  const openNodes = nodes, openLinks = links, openUid = uid;
  const openView = { x:view.x, y:view.y, k:view.k }, openMotion = S.motion;
  const openUndo = undoStack.slice(), openRedo = redoStack.slice();
  const openScratch = addPage('Open scratch');
  const openBox = (id, title) => ({ id, kind:'box', title, sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:0, y:0, w:180, h:100 });
  const openDoc = JSON.stringify({
    format:'yoruma', version:1, links:[],
    nodes:[openBox('op2', 'Two')],
    pages:[
      { id:'opA', name:'Overview', view:null, links:[], nodes:[openBox('op1', 'One')] },
      { id:'opB', name:'Invoices', view:null, links:[], nodes:[openBox('op2', 'Two')] }
    ],
    page:'opB'
  });
  ok('opening a multi-page file restores every page',
     importText(openDoc, 'open.json', 'json', true) &&
     pages.map(p => p.name).join() === 'Overview,Invoices' &&
     pageId === 'opB' && nodes.map(n => n.title).join() === 'Two');
  switchPage('opA');
  switchPage('opB');
  undo();
  ok('undo reverses opening a file, pages included',
     pages.length === 3 && pageId === openScratch.id);
  redo();
  ok('redo opens that file again',
     pages.map(p => p.name).join() === 'Overview,Invoices' && pageId === 'opB');
  switchPage('opA');
  ok('each restored page keeps its own shapes',
     nodes.map(n => n.title).join() === 'One');
  importText(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[openBox('op3', 'Solo')] }), 'one.json', 'json', true);
  ok('opening a single-page file replaces every page',
     pages.length === 1 && nodes.map(n => n.title).join() === 'Solo');
  pages = openPages; pageId = openPageId; nodes = openNodes; links = openLinks;
  uid = openUid; S.motion = openMotion;
  view.x = openView.x; view.y = openView.y; view.k = openView.k; applyView();
  undoStack.length = 0; undoStack.push(...openUndo);
  redoStack.length = 0; redoStack.push(...openRedo);
  renderPages(); render(); saveNow(true);

  window.dispatchEvent(new KeyboardEvent('keydown', { key:'ArrowRight', altKey:true }));
  ok('option-arrow moves between pages', pageId !== keepPageId);
  addPage('Scratch');
  const scratchId = pageId;
  deletePage(scratchId);
  ok('an empty page can be deleted again', !pages.some(p => p.id === scratchId));

  const cmpPage = addPage('Compare test');
  nodes.push(
    { id:'cmpA', kind:'box', title:'A', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:100, y:100, w:180, h:100 },
    { id:'cmpB', kind:'box', title:'B', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:400, y:100, w:180, h:100 },
    { id:'cmpZ', kind:'zone', title:'Zone', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:20, y:20, w:620, h:300 },
    { id:'cmpC', kind:'box', title:'C', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:100, y:560, w:180, h:100 });
  links = [
    { id:'cl1', from:'cmpA', to:'cmpB', label:'reads', color:null, motion:null, bends:[] },
    { id:'cl2', from:'cmpB', to:'cmpA', label:'acks', color:null, motion:null, bends:[] }
  ];
  const cmpIds = nodes.map(n => n.id).join();
  const dup = duplicatePage(pageId);
  ok('duplicate page keeps ids for compare',
     dup.id !== cmpPage.id && dup.nodes.map(n => n.id).join() === cmpIds);
  ok('duplicate page starts comparing with its source',
     !!compare && compare.from === cmpPage.id);
  nodes[0].x += 40;
  nodes[1].title = 'B edited';
  nodes.push({ id:'cmpNew', kind:'box', title:'New', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:100, y:400, w:180, h:100 });
  nodes = nodes.filter(n => n.id !== 'cmpZ');
  links[0].to = 'cmpNew';
  links = links.filter(l => l.id !== 'cl2');
  links.push({ id:'cl3', from:'cmpB', to:'cmpA', label:'new', color:null,
    motion:null, bends:[] });
  compare = { from: cmpPage.id };
  renderPages(); render();
  ok('compare marks moved, edited and added shapes',
     deltaView.byId.get('cmpA') === 'moved' &&
     deltaView.byId.get('cmpB') === 'edited' &&
     deltaView.byId.get('cmpNew') === 'added' &&
     deltaView.byId.get('cmpC') === 'unchanged' &&
     deltaView.removed.some(n => n.id === 'cmpZ') &&
     !!stage.querySelector('[data-role="delta-halo"]') &&
     !!stage.querySelector('[data-role="delta-ghosts"]') &&
     !!stage.querySelector('[data-role="delta-badge"]') &&
     !!stage.querySelector('g.node[data-id="cmpC"][data-delta="unchanged"]'));
  ok('compare marks added, rewired and removed arrows',
     deltaView.linkById.get('cl1') === 'rewired' &&
     deltaView.linkById.get('cl3') === 'added' &&
     deltaView.linksRemoved.some(l => l.id === 'cl2') &&
     !!stage.querySelector('[data-role="delta-link-halo"]') &&
     !!stage.querySelector('[data-role="delta-link-ghost"]'));
  ok('compare keeps its counts on the compare button',
     document.querySelector('.page-cmp').getAttribute('aria-pressed') === 'true' &&
     /Exit compare/.test(document.querySelector('.page-cmp').title) &&
     /edited/.test(document.querySelector('.page-cmp').title) &&
     /arrows/.test(document.querySelector('.page-cmp').title));
  exitCompare();
  ok('compare exits cleanly',
     compare === null && deltaView === null &&
     document.querySelector('.page-cmp').getAttribute('aria-pressed') === 'false');
  switchPage(keepPageId);
  pages = pages.filter(p => p.id !== dup.id && p.id !== cmpPage.id);

  pages = [keepPageObj];
  pageId = keepPageId;
  document.body.dataset.sticky = '0';
  renderPages(); render();
  ok('one page is left after cleanup', pages.length === 1);

  const findN = nodes, findL = links;
  nodes = [
    { id:'f1', kind:'box', title:'Find me', sub:'needle', color:null, tcolor:null,
      scolor:null, fs:1, x:100, y:100, w:180, h:100 },
    { id:'f2', kind:'store', title:'Other', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:400, y:100, w:180, h:100 }
  ];
  links = [];
  renderPages(); render();
  openFind();
  const findInput = document.getElementById('find-input');
  findInput.value = 'needle';
  findInput.dispatchEvent(new Event('input', { bubbles:true }));
  ok('find filters shapes by title or subtitle',
     document.querySelectorAll('#find-list .find-hit').length === 1 &&
     /Find me/.test(document.querySelector('#find-list .find-hit').textContent));
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Enter' }));
  ok('find selects the match and closes',
     S.selNodes[0] === 'f1' && document.getElementById('finder').hidden);
  openFind();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape' }));
  ok('find closes on escape', document.getElementById('finder').hidden);
  nodes = findN; links = findL;
  renderPages(); render();

  const stepRow = document.querySelector('.step-row');
  const stepDel = stepRow && stepRow.querySelector('button.del');
  ok('the step delete button is marked destructive',
     !!stepDel && stepDel.className === 'del' &&
     getComputedStyle(stepDel).color !== getComputedStyle(stepRow.querySelector('button')).color);
  nodes.pop(); renderStepsMenu();

  const l0 = links.length;
  setTool('arrow', 'draw');
  const A = byId('dash'), B = byId('spark');
  drag({x:A.x+A.w/2,y:A.y+A.h/2},{x:B.x+B.w/2,y:B.y+B.h/2});
  ok('arrow between two shapes', links.length === l0+1);
  const lnk = links[links.length-1];

  setTool('select', 'draw');
  const el = stage.querySelector(`[data-link="${lnk.id}"]`);
  const mid = midPoint(route(byId(lnk.from), byId(lnk.to), null, lnk));
  send('pointerdown', mid, el); send('pointerup', mid, el);
  ok('select arrow by click', S.selLinks.length === 1 && S.selLinks[0] === lnk.id);

  lnk.label = 'load and model the curated tables into the serving layer';
  render();
  const lb = stage.querySelector('[data-role="label"]');
  ok('arrow label wraps', !!lb && lb.querySelectorAll('tspan').length > 1);
  ok('arrow note clears the bend handle', !!lb &&
     Number(lb.getAttribute('y')) < mid.y &&
     lb.getAttribute('pointer-events') === 'all');

  lnk.fs = 2;
  render();
  const lb2 = stage.querySelector('[data-role="label"]');
  ok('arrow label size', !!lb2 && lb2.getAttribute('font-size') === '28');
  lnk.fs = 1;
  lnk.label = 'nightly';
  render();
  editLink(lnk);
  ok('the arrow bar steps out of the label editor',
     getComputedStyle(linkbar).display === 'none');
  document.getElementById('editor').style.display = 'none';
  editing = null; edLink = null; edNode = null;
  lnk.label = '';
  render();

  const C = byId('analysts');
  const hTo = handles.find(x => x.kind === 'linkend' && x.end === 'to');
  if (!hTo) ok('re-point arrow to another shape', false);
  else {
    drag({x:hTo.x,y:hTo.y},{x:C.x+C.w/2,y:C.y+C.h/2});
    ok('re-point arrow to another shape', lnk.to === 'analysts' && !!lnk.toSide);
  }

  S.selNodes = []; S.selLinks = [lnk.id]; render();
  const anchorFrom = anchors(byId(lnk.from), byId(lnk.to), lnk).p1;
  const repl = byId('repl');
  const linkCount = links.length;
  send('pointerdown', { x:anchorFrom.x + 9, y:anchorFrom.y });
  send('pointermove', { x:repl.x + repl.w/2, y:repl.y + repl.h/2 });
  send('pointerup', { x:repl.x + repl.w/2, y:repl.y + repl.h/2 });
  ok('re-point near endpoint', links.length === linkCount && lnk.from === 'repl');
  S.selLinks = [];

  S.selLinks = [lnk.id]; S.selNodes = []; setMotion('off');
  const wBtn = document.querySelector('#linkbar button[data-lw="3"]');
  const dBtn = document.querySelector('#linkbar button[data-dash]');
  const hBtn = document.querySelector('#linkbar button[data-head]');
  const sBtn = document.querySelector('#linkbar button[data-headstart]');
  wBtn && wBtn.click();
  dBtn && dBtn.click();
  hBtn && hBtn.click();
  sBtn && sBtn.click();
  const styled = links.find(l => l.id === lnk.id);
  ok('arrow style controls', styled.lw === 3 && styled.dash === true &&
     styled.head === false && styled.headStart === true);
  const styledPath = Array.from(stage.querySelectorAll(`[data-link="${lnk.id}"] path`))
    .find(p => (p.getAttribute('marker-start') || '').startsWith('url('));
  ok('arrow style renders', !!styledPath && styledPath.getAttribute('stroke-dasharray') === '7 5');
  const accentBefore = links.find(l => l.id === lnk.id).color;
  box.color = '#E03131';
  delete links.find(l => l.id === lnk.id).color;
  render();
  const plainPath = stage.querySelector(
    `[data-link="${lnk.id}"] path:not(.linkhit):not(.ui)`);
  const staysNeutral = plainPath && plainPath.getAttribute('stroke') === LINE;
  links.find(l => l.id === lnk.id).color = accentBefore;
  render();
  ok('arrows keep their own colour, not the shape accent', staysNeutral);

  setMotion('dashes');
  const march = stage.querySelector(`[data-link="${lnk.id}"] path.march`);
  const dashBtn = document.querySelector('#linkbar button[data-dash]');
  ok('animated flow follows style', !!march &&
     +march.getAttribute('stroke-width') === 3.7 &&
     (march.getAttribute('marker-start') || '').startsWith('url(') &&
     march.classList.contains('rev') &&
     dashBtn.disabled === false && dashBtn.classList.contains('on'));
  dashBtn.click();
  const stopped = !stage.querySelector(`[data-link="${lnk.id}"] path.march`);
  const stoppedLink = links.find(l => l.id === lnk.id);
  ok('dash toggle stops the animated flow', stopped &&
     stoppedLink.dash === false && stoppedLink.motion === 'off');

  setMotion('both');
  const reverseDot = window.__y.motionEls.find(x => x.id === lnk.id);
  ok('reverse dots follow the start head', !!reverseDot && reverseDot.dir === -1);
  setMotion('off');

  S.selNodes = [box.id]; S.selLinks = []; render();
  const l1 = links.length;
  const ph = handles.find(x => x.kind === 'newedge' && x.side === 'e');
  if (!ph) ok('paddle edge with side', false);
  else {
    drag({x:ph.x,y:ph.y},{x:C.x+C.w/2,y:C.y+C.h/2});
    const pl = links[links.length-1];
    ok('paddle edge with side', links.length === l1+1 && pl.fromSide === 'e');
  }

  S.selNodes = [box.id]; S.selLinks = []; render();
  const rh = handles.find(x => x.kind === 'resize' && x.corner === 'se');
  const w0 = box.w, h0 = box.h;
  if (!rh) ok('resize handles', false);
  else {
    drag({x:rh.x,y:rh.y},{x:rh.x+60,y:rh.y+40});
    ok('resize handles', box.w >= w0+40 && box.h >= h0+30);
  }

  const sw = swEl.children[2];
  const r2 = sw.getBoundingClientRect();
  sw.dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX:r2.left+7, clientY:r2.top+7, pointerId:1 }));
  const nb = toScreen({ x:box.x+box.w/2, y:box.y+box.h/2 });
  window.dispatchEvent(new PointerEvent('pointerup', { bubbles:true, clientX:nb.x, clientY:nb.y }));
  ok('drag a swatch onto a shape', box.color === sw.dataset.hex);

  setMotion('dots');
  ok('dots render', motionEls.length > 0);
  const dotEl = motionEls[0];
  dotEl.el.setAttribute('cx', '');
  tickFrame(performance.now() + 200);
  tickFrame(performance.now() + 600);
  const dotMoved = dotEl.el.getAttribute('cx') !== '' &&
                   Number.isFinite(Number(dotEl.el.getAttribute('cx')));
  ok('dots travel along their arrows', dotMoved && dotEl.el.getAttribute('opacity') === '.9');
  setMotion('live');
  const comets = stage.querySelectorAll('path.comet');
  const halos = stage.querySelectorAll('path.comet-halo');
  const cometDash = comets[0] && comets[0].getAttribute('stroke-dasharray');
  ok('live motion draws a travelling comet',
     comets.length === links.length && halos.length === links.length &&
     !!cometDash && cometDash.split(' ').length === 2 &&
     comets[0].getAnimations().length === 1 &&
     Number(comets[0].getAttribute('data-lap')) > 20);
  setMotion('off');
  ok('leaving live removes the comets', stage.querySelectorAll('path.comet').length === 0);

  const pe = (type, cx, cy) => stage.dispatchEvent(new PointerEvent(type, {
    bubbles:true, cancelable:true, clientX:cx, clientY:cy, button:0,
    buttons: type === 'pointerup' ? 0 : 1, pointerId:1, isPrimary:true, pointerType:'mouse' }));
  const clickText = (id, role) => {
    const el = stage.querySelector(`g.node[data-id="${id}"] [data-role="${role}"]`);
    if (!el) return false;
    const q = el.getBoundingClientRect();
    pe('pointerdown', (q.left+q.right)/2, (q.top+q.bottom)/2);
    pe('pointerup', (q.left+q.right)/2, (q.top+q.bottom)/2);
    return true;
  };
  const clickSwatch = n => {
    const sw3 = swEl.children[n];
    const q = sw3.getBoundingClientRect();
    sw3.dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX:q.left+5, clientY:q.top+5, pointerId:1 }));
    window.dispatchEvent(new PointerEvent('pointerup', { bubbles:true, clientX:q.left+5, clientY:q.top+5 }));
    return sw3.dataset.hex;
  };

  const hn = { id:'h1', kind:'heading', title:'SECTION', sub:'', color:null, tcolor:null,
    scolor:null, fill:null, fs:1, x:980, y:760, w:260, h:24 };
  nodes.push(hn); render();
  const gotH = clickText('h1', 'title');
  const hexH = clickSwatch(3);
  ok('heading title colour', gotH && hn.tcolor === hexH);

  const sn = { id:'s1', kind:'box', title:'Title', sub:'subtitle', color:null, tcolor:null,
    scolor:null, fill:null, fs:1, x:980, y:820, w:200, h:80 };
  nodes.push(sn); render();
  const gotS = clickText('s1', 'sub');
  const hexS = clickSwatch(5);
  ok('subtitle colour', gotS && sn.scolor === hexS);

  setTool('arrow', 'draw');
  const oA = byId('oltp'), oB = byId('repl');
  const multi0 = links.length;
  drag({ x:oA.x + oA.w/2, y:oA.y + oA.h },
       { x:oB.x + oB.w*0.25, y:oB.y + oB.h });
  drag({ x:oA.x + oA.w, y:oA.y + oA.h*0.25 },
       { x:oB.x + oB.w, y:oB.y + oB.h*0.25 });
  ok('two arrows between the same pair', links.length === multi0 + 2);

  const srcN = byId('model'), tgtN = byId('analysts');
  const lcorner = links.length;
  drag({ x: srcN.x + srcN.w/2, y: srcN.y + srcN.h/2 },
       { x: tgtN.x + tgtN.w, y: tgtN.y });
  const lk2 = links[links.length-1];
  ok('arrow lands on a corner', links.length === lcorner + 1 &&
     lk2.to === 'analysts' && lk2.toSide === 'e' && lk2.toT < 0.12);

  setTool('line', 'draw');
  const nl = nodes.length;
  drag({x:700,y:820},{x:900,y:950});
  ok('free line shape', nodes.length === nl+1 && nodes[nodes.length-1].kind === 'line');

  setTool('arrow', 'draw');
  const na = nodes.length;
  drag({x:980,y:820},{x:1150,y:940});
  ok('free arrow shape', nodes.length === na+1 && nodes[nodes.length-1].kind === 'arrow');

  setTool('select', 'draw');
  const prevPaint = S.paint;
  S.paint = 'tint';
  const sw2 = swEl.children[4];
  const rb = sw2.getBoundingClientRect();
  sw2.dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX:rb.left+7, clientY:rb.top+7, pointerId:1 }));
  const fb = toScreen({ x:box.x+box.w/2, y:box.y+box.h/2 });
  window.dispatchEvent(new PointerEvent('pointerup', { bubbles:true, clientX:fb.x, clientY:fb.y }));
  ok('drag a swatch tints a card', box.fill === sw2.dataset.hex && box.tint === true);
  S.paint = prevPaint;

  const keptFill = box.fill;
  box.fill = null;
  S.selNodes = [box.id]; S.selLinks = [];
  S.paint = 'tint';
  applyColor('#08829C');
  S.selNodes = [];
  render();
  const trect = stage.querySelector(`g.node[data-id="${box.id}"] rect`);
  ok('tinted card', !!trect && trect.getAttribute('fill') === pastel('#08829C'));
  box.color = '#E03131';
  render();
  const combo = stage.querySelector(`g.node[data-id="${box.id}"] rect`);
  ok('outline and tint keep separate colours',
     box.fill === '#08829C' && box.tint === true &&
     combo.getAttribute('fill') === pastel('#08829C') &&
     combo.getAttribute('stroke') === '#E03131');
  box.tint = false; box.color = null; box.fill = keptFill;
  S.paint = 'line';
  render();

  const moved = byId('repl');
  const zx = moved.x, zy = moved.y;
  const startP = toScreen({ x:moved.x+moved.w/2, y:moved.y+moved.h/2 });
  const endP = toScreen({ x:moved.x+moved.w/2 + 3, y:moved.y+moved.h/2 + 60 });
  send('pointerdown', { x:moved.x+moved.w/2, y:moved.y+moved.h/2 });
  send('pointermove', { x:moved.x+moved.w/2+3, y:moved.y+moved.h/2+60 });
  send('pointerup', { x:moved.x+moved.w/2+3, y:moved.y+moved.h/2+60 });
  ok('drag moves a shape', moved.y > zy + 40);

  setTool('zone', 'draw');
  const nz = nodes.length;
  drag({x:150,y:820},{x:520,y:1000});
  const zone = nodes[nodes.length-1];
  ok('zone created', nodes.length === nz+1 && zone.kind === 'zone');
  setTool('select', 'draw');
  send('pointerdown', {x:zone.x+zone.w/2, y:zone.y+zone.h/2});
  send('pointerup', {x:zone.x+zone.w/2, y:zone.y+zone.h/2});
  ok('zone body is click-through', S.selNodes.length === 0);
  send('pointerdown', {x:zone.x+2, y:zone.y+zone.h/2});
  send('pointerup', {x:zone.x+2, y:zone.y+zone.h/2});
  ok('zone border selects', S.selNodes[0] === zone.id);
  clearSel(); setTool('hand', 'draw'); render();
  const vx0 = view.x, vy0 = view.y;
  send('pointerdown', { x:600, y:600 });
  send('pointermove', { x:660, y:640 });
  send('pointerup', { x:660, y:640 });
  ok('hand tool pans without selecting',
     view.x === vx0 + 60 && view.y === vy0 + 40 && S.selNodes.length === 0);
  setTool('select', 'draw');
  S.selNodes = [box.id]; render();
  const panAt = (type, buttons, button) => {
    const r = stage.getBoundingClientRect();
    stage.dispatchEvent(new PointerEvent(type, { bubbles:true, cancelable:true,
      pointerId:2, pointerType:'mouse', clientX:r.left + 500, clientY:r.top + 400,
      button, buttons }));
  };
  panAt('pointerdown', 2, 2);
  ok('panning hides the floating bars',
     document.body.classList.contains('panning') &&
     getComputedStyle(document.querySelector('#shaper')).display === 'none');
  panAt('pointerup', 0, 2);
  ok('the bars return when the pan ends',
     !document.body.classList.contains('panning') &&
     getComputedStyle(document.querySelector('#shaper')).display === 'flex');
  S.selNodes = []; render();

  setTool('box', 'draw');
  drag({x:zone.x+40,y:zone.y+40},{x:zone.x+240,y:zone.y+160});
  const kid = nodes[nodes.length-1];
  setTool('select', 'draw');
  selectNodes([zone.id], false);
  render();
  const zw = zone.w, kw = kid.w, kx = kid.x, ky = kid.y, kh = kid.h;
  drag({x:zone.x+zone.w,y:zone.y+zone.h},{x:zone.x+zone.w+120,y:zone.y+zone.h+80});
  ok('zone resize leaves children alone',
    zone.w >= zw+100 && zone.h >= 240 &&
    kid.w === kw && kid.h === kh && kid.x === kx && kid.y === ky);

  const zo1 = { id:'zo1', kind:'zone', title:'Outer', color:null, tcolor:null, scolor:null,
    fs:1, x:400, y:1250, w:300, h:220 };
  const zi1 = { id:'zi1', kind:'zone', title:'Inner', color:null, tcolor:null, scolor:null,
    fs:1, x:430, y:1290, w:160, h:120 };
  const zs1 = { id:'zs1', kind:'box', title:'Leaf', color:null, tcolor:null, scolor:null,
    fs:1, x:450, y:1310, w:100, h:60 };
  nodes.push(zo1, zi1, zs1);
  setTool('select', 'draw');
  const ox = zo1.x;
  send('pointerdown', { x:zo1.x+2, y:zo1.y+zo1.h/2 });
  send('pointermove', { x:zo1.x+42, y:zo1.y+zo1.h/2+30 });
  send('pointerup', { x:zo1.x+42, y:zo1.y+zo1.h/2+30 });
  ok('nested zone moves', zo1.x === ox+40 && zi1.x === 470 && zs1.x === 490);

  const keepN = nodes, keepL = links;
  nodes = []; links = [];
  loadExample('bi');
  ok('example loads', nodes.length >= 10 && links.length >= 6 &&
     !!stage.querySelector('g.node[data-id="b_oltp"]'));

  const badExamples = EXAMPLES.filter(ex => {
    const ids = new Set(ex.nodes.map(n => n.id));
    return !ex.source || !ex.sourceName || ids.size !== ex.nodes.length ||
      ex.nodes.some(n => !Number.isFinite(n.x) || !Number.isFinite(n.y) ||
        !Number.isFinite(n.w) || !Number.isFinite(n.h)) ||
      ex.links.some(l => !ids.has(l.from) || !ids.has(l.to));
  });
  ok('every example is sourced, self-contained and uses unique ids',
     badExamples.length === 0);
  ok('cloud, hybrid and migration examples are in the menu',
     ['aws','gcp','azure','hybrid','dr','migration']
       .every(id => EXAMPLES.some(e => e.id === id)));
  nodes = keepN; links = keepL; render();
  nodes.pop(); nodes.pop(); nodes.pop(); render();

  const zb = { id:'zb1', kind:'zone', title:'VPC', color:null, tcolor:null, scolor:null,
    fs:1, x:200, y:1500, w:260, h:180, band:true, solid:true };
  nodes.push(zb); render();
  const zbG = stage.querySelector('g.node[data-id="zb1"]');
  const zbRect = zbG && zbG.querySelector('rect');
  ok('zone band', !!zbG && !!zbG.querySelector('[data-role="zone-band"]') &&
     !!zbRect && !zbRect.getAttribute('stroke-dasharray'));
  const bandLabel = zbG && zbG.querySelector('[data-role="zone-band-label"]');
  ok('zone band keeps the caps of a plain zone',
     !!bandLabel && bandLabel.textContent === 'VPC');
  zb.logo = iconDataUri(kafka);
  render();
  const zoneLogo = stage.querySelector('g.node[data-id="zb1"] [data-role="zone-logo"]');
  const shifted = stage.querySelector('g.node[data-id="zb1"] [data-role="zone-band-label"]');
  ok('a zone band can wear a vendor logo',
     !!zoneLogo && !!shifted && Number(shifted.getAttribute('x')) > zb.x + 20);
  ok('the draw.io export carries the zone logo',
     drawioXML().includes('zb1_logo'));
  zb.logo = null;
  nodes.pop(); render();

  const hitText = { id:'ht1', kind:'text', title:'notes', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:100, y:1700, w:160, h:26 };
  const hitArrow = { id:'ha1', kind:'arrow', title:'', sub:'', color:null, tcolor:null,
    scolor:null, fs:1, x:0, y:1713, w:400, h:0 };
  nodes.push(hitText, hitArrow); render();
  ok('clicking text over an arrow picks the text',
     nodeAt({ x:170, y:1713 }, 0) === hitText);
  render();
  const arrowEl = stage.querySelector(`[data-link="${hitArrow.id}"]`);
  const at = { x:170, y:1713 };
  send('pointerdown', at, arrowEl); send('pointerup', at, arrowEl);
  ok('a click on a note keeps the text, not the arrow behind it',
     S.selNodes.includes(hitText.id) && !S.selLinks.includes(hitArrow.id));
  S.selNodes = []; S.selLinks = []; render();
  nodes.pop(); nodes.pop(); render();

  const before = nodes.length;
  snapshot(); nodes.pop(); render(); undo();
  ok('undo restores', nodes.length === before);
  redo();
  ok('redo reapplies', nodes.length === before - 1);
  undo();

  S.selNodes = [box.id]; S.selLinks = []; render();
  const nd = nodes.length;
  duplicateSelection();
  ok('duplicate selection', nodes.length === nd + 1 && nodes[nodes.length-1].id !== box.id);
  undo();

  S.selNodes = [box.id]; S.selLinks = []; render();
  const liveBox = byId(box.id);
  const clip = buildClipboard();
  const np = nodes.length, bx = liveBox.x;
  pasteClipboard(clip);
  ok('paste selection', nodes.length === np + 1 && nodes[nodes.length-1].x === bx + 24);
  undo();

  const zi = byId('oltp');
  S.selNodes = [zi.id]; S.selLinks = []; render();
  reorderSelection(true);
  ok('bring to front', nodes[nodes.length-1].id === zi.id);
  reorderSelection(false);
  ok('send to back', nodes[0].id === zi.id);
  undo(); undo();

  const cf = document.getElementById('catalog-filter');
  cf.value = 'lineage';
  cf.dispatchEvent(new Event('input', { bubbles:true }));
  const vis = Array.from(document.querySelectorAll('#catalog .chip')).filter(c => !c.hidden);
  ok('blocks filter', vis.length > 0 && vis.every(c => /lineage/i.test(c.dataset.label)));
  ok('blocks filter leaves only the matching subtitle',
     Array.from(document.querySelectorAll('#catalog .catalog-section'))
       .filter(s => !s.hidden).length === 1);
  ok('blocks catalog carries the full inventory',
     document.querySelectorAll('#catalog .chip').length === 123);
  ok('blocks catalog groups chips under subtitles',
     document.querySelectorAll('#catalog .catalog-sub').length === 15);
  cf.value = '';
  cf.dispatchEvent(new Event('input', { bubbles:true }));

  S.selNodes = [box.id]; S.selLinks = []; render();
  const sbar = document.getElementById('stylebar');
  ok('style bar follows the selection',
     getComputedStyle(sbar).display === 'block' &&
     document.getElementById('swatches').children.length > 12 &&
     getComputedStyle(document.getElementById('paint')).display !== 'none');
  ok('inspector is gone', !document.getElementById('i-x'));
  setTool('box', 'draw');
  ok('style bar steps out of the way while drawing',
     getComputedStyle(document.getElementById('stylebar')).display === 'none');
  setTool('select', 'draw');
  render();
  S.selNodes = [box.id]; S.selLinks = []; render();
  const sbRect = sbar.getBoundingClientRect();
  ok('style bar docks at the top right',
     sbRect.right <= window.innerWidth && sbRect.right > window.innerWidth - 60 &&
     sbRect.top < 140);
  const openMenus = () => ['steps-menu','demo-menu','menu']
    .filter(id => document.getElementById(id).classList.contains('on'));
  const menuFor = { 'btn-steps':'steps-menu', 'btn-demo':'demo-menu', 'btn-file':'menu' };
  let menuOk = true, fileClipped = 0;
  Object.keys(menuFor).forEach(id => {
    document.getElementById(id).click();
    const open = openMenus();
    if (open.length !== 1 || open[0] !== menuFor[id]) menuOk = false;
    if (id === 'btn-file')
      fileClipped = Array.from(document.querySelectorAll('#menu button'))
        .filter(btn => btn.scrollWidth > btn.clientWidth + 1).length;
  });
  const fileRight = document.getElementById('menu').getBoundingClientRect().right;
  document.body.click();
  ok('only one top menu opens at a time', menuOk && openMenus().length === 0);
  document.body.click();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'s' }));
  ok('S opens the steps panel and lands on its first button',
     document.getElementById('steps-menu').classList.contains('on') &&
     document.activeElement === document.querySelector('#steps-menu button'));
  document.body.click();
  ok('file menu fits its labels on screen',
     fileClipped === 0 && fileRight <= window.innerWidth);
  const firstLink = links[0];
  S.selNodes = []; S.selLinks = [firstLink.id]; render();
  ok('style bar serves arrows too',
     getComputedStyle(sbar).display === 'block' &&
     document.getElementById('paint').style.display === 'none');
  S.selNodes = []; S.selLinks = []; render();
  ok('style bar hides without a selection',
     getComputedStyle(sbar).display === 'none');
  const toolBtn = document.querySelector('#tools button[data-tool="select"]');
  setTool('box', 'draw');
  const boxBtn = document.querySelector('#tools button[data-tool="box"]');
  const ariaTools = toolBtn.getAttribute('aria-label') === 'Select' &&
    toolBtn.getAttribute('aria-pressed') === 'false' &&
    boxBtn.getAttribute('aria-pressed') === 'true';
  setTool('select', 'draw');
  const swFocus = document.querySelector('#swatches .sw');
  const swAria = swFocus.getAttribute('role') === 'button' && swFocus.tabIndex === 0 &&
    /colour|no colour/.test(swFocus.getAttribute('aria-label') || '');
  const paintAria = Array.from(document.querySelectorAll('#paint button'))
    .every(b => !!b.getAttribute('aria-label') && !!b.hasAttribute('aria-pressed'));
  ok('controls expose labels and pressed state', ariaTools && swAria && paintAria);
  const cleanPaletteHexes = Array.from(document.querySelectorAll('#swatches .sw'))
    .slice(1, -1).map(d => d.dataset.hex);
  ok('swatches use the curated clean palette',
     cleanPaletteHexes.join() === CLEAN_PALETTE.join() &&
     cleanPaletteHexes.includes('#657486') &&
     cleanPaletteHexes.includes('#74B816') &&
     cleanPaletteHexes.includes('#E599F7'));
  S.selNodes = [box.id]; S.paint = 'line'; render();
  swFocus.focus();
  const keyHex = swFocus.dataset.hex;
  swFocus.dispatchEvent(new KeyboardEvent('keydown', { key:'Enter', bubbles:true }));
  const keyPainted = keyHex ? box.color === keyHex : box.color == null;
  S.selNodes = []; render();
  ok('swatches work from the keyboard', keyPainted && document.activeElement === swFocus);
  setPresent(true);
  const stepsTotal = presentSteps.length;
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'2' }));
  const jumped = presentIndex === Math.min(1, stepsTotal - 1);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'0' }));
  const backToOverview = presentIndex === 0;
  setPresent(false);
  ok('number keys jump to a step in present mode', jumped && backToOverview);

  setPresent(true);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'2' }));
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Home' }));
  const homeBack = presentIndex === 0;
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'2' }));
  presentBadge.click();
  const badgeBack = presentIndex === 0 &&
    presentBadge.textContent.startsWith('overview');
  setPresent(false);
  ok('Home and the step badge return to the overview', homeBack && badgeBack);

  window.dispatchEvent(new KeyboardEvent('keydown', { key:'P', shiftKey:true }));
  const keyOn = document.body.classList.contains('present');
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'P', shiftKey:true }));
  const keyOff = !document.body.classList.contains('present');
  ok('Shift+P toggles present mode', keyOn && keyOff);
  const keepPMN = nodes, keepPML = links;
  nodes = [
    { id:'pm1', kind:'box', title:'P1', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:0, y:0, w:180, h:90 },
    { id:'pm2', kind:'box', title:'P2', sub:'', color:null, tcolor:null,
      scolor:null, fs:1, x:400, y:0, w:180, h:90 }];
  links = [
    { id:'pml1', from:'pm1', to:'pm2', label:'', color:null, motion:'dots', bends:[] },
    { id:'pml2', from:'pm2', to:'pm1', label:'', color:null, motion:'dashes', bends:[] }];
  render();
  const dotsEdit = motionEls.length;
  setPresent(true);
  const dotsPresent = motionEls.length;
  const marchPaused = Array.from(document.querySelectorAll('#viewport path.march'))
    .every(p => getComputedStyle(p).animationPlayState === 'paused');
  setPresent(false);
  const dotsBack = motionEls.length;
  nodes = keepPMN; links = keepPML; render();
  ok('present mode stills the ambient motion',
     dotsEdit === 1 && dotsPresent === 0 && dotsBack === 1 && marchPaused);
  setPresent(true);
  const advBefore = presentIndex;
  const lasersBefore = stage.querySelectorAll('path.laser').length;
  sendAlt('pointerdown', { x:300, y:900 });
  for (let i = 1; i <= 5; i++) sendAlt('pointermove', { x:300 + i*20, y:900 });
  const laserInPresent = stage.querySelectorAll('path.laser').length > lasersBefore;
  sendAlt('pointerup', { x:400, y:900 });
  send('pointerdown', { x:300, y:900 });
  send('pointerup', { x:300, y:900 });
  const stayed = presentIndex === advBefore;
  setPresent(false);
  ok('the laser draws in present mode and a click does not advance',
     laserInPresent && stayed);
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'p' }));
  const pTile = S.tool === 'people';
  setTool('select', 'draw');
  ok('plain P still picks the Consumers tile', pTile);

  setPresent(true);
  const asideHidden = getComputedStyle(document.querySelector('aside')).display === 'none';
  ok('present mode', document.body.classList.contains('present') && asideHidden);

  const pzA = { id:'pz1', kind:'zone', title:'02 / Later', x:900, y:0, w:80, h:80 };
  const pzB = { id:'pz2', kind:'zone', title:'01 / First', x:0, y:400, w:80, h:80 };
  nodes.push(pzA, pzB);
  const order = presentZones().map(z => z.id);
  ok('present step order', order.indexOf('pz2') !== -1 && order.indexOf('pz1') !== -1 &&
     order.indexOf('pz2') < order.indexOf('pz1'));
  nodes.pop(); nodes.pop();

  const selIds = [box.id, byId('dash').id];
  S.selNodes = selIds.slice();
  const nf = nodes.length;
  addStep();
  const fr = nodes[nodes.length-1];
  ok('step add', nodes.length === nf+1 && fr.kind === 'frame' &&
     fr.members.length === 2 && presentFrames().some(f => f.id === fr.id));
  render();
  const stepBadge = stage.querySelector('[data-step-badge="' + fr.id + '"]');
  ok('a step shows its number on the canvas',
     !!stepBadge && stepBadge.textContent.trim() === String(fr.step));
  document.body.classList.add('present');
  ok('present mode hides the step numbers',
     getComputedStyle(stepBadge).display === 'none');
  stepNums.present = true; applyStepNums();
  const numsInPresent = getComputedStyle(stepBadge).display !== 'none';
  document.body.classList.remove('present');
  stepNums.present = false; stepNums.edit = false; applyStepNums();
  const numsOffInEdit = getComputedStyle(stepBadge).display === 'none';
  stepNums.edit = true; applyStepNums();
  ok('step numbers can be shown in present mode or hidden while editing',
     numsInPresent && numsOffInEdit);
  document.body.classList.add('present');
  stepNums.present = false; applyStepNums();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'n' }));
  const nShows = stepNums.present &&
    getComputedStyle(stepBadge).display !== 'none';
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'n' }));
  const nHides = !stepNums.present &&
    getComputedStyle(stepBadge).display === 'none';
  document.body.classList.remove('present');
  ok('N toggles the numbers while presenting', nShows && nHides);
  document.body.classList.add('present');
  stepNums.present = false; applyStepNums();
  numsBtn.click();
  const btnOn = stepNums.present && numsBtn.classList.contains('on') &&
    getComputedStyle(stepBadge).display !== 'none';
  numsBtn.click();
  document.body.classList.remove('present');
  ok('the zoombar button toggles the numbers too', btnOn && !stepNums.present);
  stepNums.edit = true; applyStepNums();
  numsBtn.click();
  const editHides = !stepNums.edit &&
    getComputedStyle(stepBadge).display === 'none';
  numsBtn.click();
  const editShows = stepNums.edit &&
    getComputedStyle(stepBadge).display !== 'none';
  ok('the zoombar button toggles the numbers while editing', editHides && editShows);
  removeStep(fr.id);
  S.selNodes = [box.id];
  const stepsBeforeShift = presentFrames().length;
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'S', shiftKey:true }));
  ok('Shift+S adds a step from the selection',
     presentFrames().length === stepsBeforeShift + 1);
  document.getElementById('btn-steps').click();
  const clearStepsBtn = document.querySelector('#steps-menu .clear-steps');
  const shapesBeforeClear = nodes.filter(n => n.kind !== 'frame').length;
  ok('the steps panel offers to clear every step', !!clearStepsBtn);
  clearStepsBtn.click();
  ok('clear all steps keeps the shapes',
     presentFrames().length === 0 &&
     nodes.filter(n => n.kind !== 'frame').length === shapesBeforeClear);
  document.body.click();

  const rnA = { id:'rnA', kind:'box', title:'RA', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:100, y:1200, w:120, h:60 };
  const rnB = { id:'rnB', kind:'box', title:'RB', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:340, y:1200, w:120, h:60 };
  nodes.push(rnA, rnB);
  selectNodes(['rnA'], false); addStep();
  const rnF1 = presentFrames().find(f => (f.members || []).includes('rnA'));
  selectNodes(['rnB'], false); addStep();
  const rnF2 = presentFrames().find(f => (f.members || []).includes('rnB'));
  document.getElementById('btn-steps').click();
  const rnRows = () => Array.from(document.querySelectorAll('#steps-menu .step-row .name'));
  ok('an unnamed step is labelled by its number',
     rnRows().length === 2 && rnRows()[0].textContent === 'Step 1' &&
     rnRows()[1].textContent === 'Step 2');
  rnRows()[0].dispatchEvent(new MouseEvent('dblclick', { bubbles:true }));
  const rnInput = document.querySelector('#steps-menu .step-name-edit');
  ok('double-clicking a name opens a rename field',
     !!rnInput && rnInput.value === '' && rnInput.placeholder === 'Step 1');
  rnInput.value = 'Ingest';
  rnInput.dispatchEvent(new KeyboardEvent('keydown', { key:'Enter', bubbles:true }));
  ok('renaming a step sticks and saves',
     rnF1.title === 'Ingest' && rnRows()[0].textContent === 'Ingest' &&
     JSON.parse(docJSON()).nodes.some(n => n.id === rnF1.id && n.title === 'Ingest'));
  rnRows()[0].dispatchEvent(new MouseEvent('dblclick', { bubbles:true }));
  const rnEsc = document.querySelector('#steps-menu .step-name-edit');
  rnEsc.value = 'Discarded';
  rnEsc.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
  ok('Escape cancels a step rename', rnF1.title === 'Ingest');
  moveStep(rnF2.id, -1); renderStepsMenu();
  ok('reordering does not leave a stale default name',
     presentFrames()[0].id === rnF2.id && rnRows()[0].textContent === 'Step 1' &&
     rnRows()[1].textContent === 'Ingest');
  setPresent(true);
  showStep(presentSteps.indexOf(rnF1));
  ok('present mode shows a step by its name',
     presentBadge.textContent.includes('Ingest'));
  setPresent(false);
  removeStep(rnF1.id); removeStep(rnF2.id);
  nodes = nodes.filter(n => n.id !== 'rnA' && n.id !== 'rnB');
  S.selNodes = []; render(); document.body.click();

  const sA = { id:'saStep', kind:'box', title:'SA', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:100, y:900, w:120, h:60 };
  const sB = { id:'sbStep', kind:'box', title:'SB', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:340, y:900, w:120, h:60 };
  nodes.push(sA, sB);
  selectNodes(['saStep', 'sbStep'], false);
  addStep();
  const sFrame = presentFrames().find(f => (f.members || []).includes('saStep'));
  S.selNodes = ['saStep']; render();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Delete' }));
  ok('deleting a member shrinks the step',
     !!sFrame && presentFrames().some(f => f.id === sFrame.id &&
       f.members.length === 1 && f.members[0] === 'sbStep'));
  const badgeX = Number(stage.querySelector(
    `[data-step-badge="${sFrame.id}"] circle`).getAttribute('cx'));
  nodes.find(n => n.id === 'sbStep').x += 400; render();
  const badgeX2 = Number(stage.querySelector(
    `[data-step-badge="${sFrame.id}"] circle`).getAttribute('cx'));
  ok('the step number follows its member', badgeX2 > badgeX + 100);
  S.selNodes = ['sbStep']; render();
  window.dispatchEvent(new KeyboardEvent('keydown', { key:'Delete' }));
  ok('deleting the last member removes the step',
     !presentFrames().some(f => f.id === sFrame.id) &&
     !stage.querySelector(`[data-step-badge="${sFrame.id}"]`));

  S.selNodes = [];

  const zT = { id:'zt', kind:'zone', title:'', color:null, tcolor:null, scolor:null,
    fs:1, x:0, y:0, w:100, h:100 };
  const cT = { id:'ct', kind:'box', title:'', color:null, tcolor:null, scolor:null,
    fs:1, x:10, y:10, w:20, h:20 };
  nodes.push(zT, cT);
  ok('step zone members', stepMembers({ members:['zt'] }).has('ct'));
  nodes.pop(); nodes.pop();

  S.selNodes = [box.id];
  const beforeSteps = presentFrames().length;
  addStep();
  addStep();
  const nasty = { id:'mz', kind:'box', title:'A [b] "c" | d', sub:'', color:null,
    tcolor:null, scolor:null, fs:1, x:0, y:0, w:10, h:10 };
  const metaFr = { id:'mf', kind:'frame', title:'Step 9', members:[], step:9,
    x:0, y:0, w:5, h:5 };
  nodes.push(nasty, metaFr);
  const mm = mermaid();
  ok('mermaid escape', mm.includes('n_mz["A b c d"]') && !mm.includes('n_mf'));
  nodes.pop(); nodes.pop();

  const rawDoc = JSON.stringify({ format:'yoruma', version:1, links:[], nodes:[
    { id:'a1', kind:'box', title:'A', x:0, y:0, w:10, h:10, tint:true, junk:'x',
      logo:'data:image/png;base64,AAA' },
    { id:'f1', kind:'frame', title:'S', x:0, y:0, w:1, h:1, step:2,
      members:['a1', 'gone', 'a1'] }
  ] });
  const pd = parseDoc(rawDoc);
  const pdA = pd.nodes[0], pdF = pd.nodes[1];
  ok('document fields', pdA.tint === true && !('junk' in pdA) &&
     pdA.logo === 'data:image/png;base64,AAA' &&
     pdF.step === 2 && pdF.members.length === 1 && pdF.members[0] === 'a1');
  const deadFrame = parseDoc(JSON.stringify({ format:'yoruma', version:1, links:[],
    nodes:[{ id:'lone', kind:'box', x:0, y:0, w:10, h:10 },
      { id:'dead', kind:'frame', x:0, y:0, w:1, h:1, step:1, members:['ghost'] }] }));
  ok('a step whose members are gone disappears on load',
     deadFrame.nodes.length === 1 && deadFrame.nodes[0].id === 'lone');

  let bigDoc = false, hugeDoc = false;
  try { parseDoc('x'.repeat(DOC_MAX_CHARS + 1)); } catch (e){ bigDoc = /too large/.test(e.message); }
  try {
    const many = Array.from({ length: DOC_MAX_ITEMS + 1 }, (_, i) =>
      ({ id:'b' + i, kind:'box', x:0, y:0, w:1, h:1 }));
    parseDoc(JSON.stringify({ format:'yoruma', version:1, nodes:many, links:[] }));
  } catch (e){ hugeDoc = /too many/.test(e.message); }
  ok('document limits', bigDoc && hugeDoc);

  ok('step duplicate guard', presentFrames().length === beforeSteps + 1);
  presentFrames().filter(f => (f.members || []).includes(box.id))
    .forEach(f => removeStep(f.id));
  S.selNodes = [];

  const doc = JSON.parse(docJSON());
  ok('json export document', doc.format === 'yoruma' && doc.version === 1 &&
     doc.nodes.length === nodes.length && doc.links.length === links.length);

  const round = parseDoc(docJSON());
  ok('json import round-trip', round.nodes.length === nodes.length &&
     round.links.length === links.length);

  let badLinks = false;
  try {
    parseDoc(JSON.stringify({ format:'yoruma', version:1, nodes:[],
      links:[{ id:'bad', from:'missing', to:'missing' }] }));
  } catch (e){ badLinks = true; }
  ok('json import rejects bad links', badLinks);

  const lintN = nodes, lintL = links;
  nodes = [
    { id:'LX', kind:'box', title:'A', sub:'', color:null, tcolor:null, scolor:null,
      fill:null, fs:1, x:100, y:100, w:180, h:110 },
    { id:'LY', kind:'box', title:'B', sub:'', color:null, tcolor:null, scolor:null,
      fill:null, fs:1, x:700, y:100, w:180, h:110 },
    { id:'LZ', kind:'box', title:'wall', sub:'', color:null, tcolor:null, scolor:null,
      fill:null, fs:1, x:380, y:60, w:160, h:180 },
    { id:'LW', kind:'box', title:'supercalifragilisticexpialidocious', sub:'', color:null,
      tcolor:null, scolor:null, fill:null, fs:1, x:100, y:400, w:140, h:80 },
    { id:'LC', kind:'box', title:'one two three four five six seven eight', sub:'', color:null,
      tcolor:null, scolor:null, fill:null, fs:1, x:100, y:560, w:140, h:80 }
  ];
  links = [{ id:'lk1', from:'LX', to:'LY', color:null, motion:null, label:'',
    way:null, head:true, fromSide:'e', fromT:0.5, toSide:'w', toT:0.5 }];
  render();
  const li = lintIssues();
  ok('lint flags text outside the shape',
    li.some(i => i.id === 'LW' && i.type === 'text' && /outside/.test(i.msg)));
  ok('lint flags cut-off text',
    li.some(i => i.id === 'LC' && i.type === 'text' && /cut/.test(i.msg)));
  ok('lint flags an arrow crossing a shape',
    li.some(i => i.id === 'lk1' && i.type === 'cross'));
  nodes = nodes.filter(n => n.id !== 'LZ');
  render();
  ok('lint stays quiet without the crossing',
    !lintIssues().some(i => i.type === 'cross'));

  nodes.push(
    { id:'LO1', kind:'box', title:'left block', sub:'', color:null, tcolor:null,
      scolor:null, fill:null, fs:1, x:100, y:700, w:180, h:110 },
    { id:'LO2', kind:'box', title:'right block', sub:'', color:null, tcolor:null,
      scolor:null, fill:null, fs:1, x:200, y:740, w:180, h:110 });
  render();
  ok('lint flags overlapping shapes',
    lintIssues().some(i => i.type === 'overlap' &&
      (i.id === 'LO1' || i.id === 'LO2')));
  nodes.pop(); nodes.pop();

  nodes.push({ id:'LL', kind:'box', title:'label wall', sub:'', color:null,
    tcolor:null, scolor:null, fill:null, fs:1, x:450, y:120, w:80, h:60 });
  links[0].label = 'reads';
  render();
  ok('lint flags a label sitting on a shape',
    lintIssues().some(i => i.id === 'lk1' && i.type === 'label'));
  links[0].label = '';
  nodes.pop();

  const denseN = nodes, denseL = links;
  nodes = Array.from({ length:25 }, (_, i) => ({
    id:'LD' + i, kind:'box', title:'n' + i, sub:'', color:null, tcolor:null,
    scolor:null, fill:null, fs:1,
    x:(i % 5)*260, y:Math.floor(i / 5)*160, w:200, h:100 }));
  links = [];
  render();
  ok('lint flags an overfull page',
    lintIssues().some(i => i.type === 'dense'));
  nodes = denseN; links = denseL;
  render();

  syncLint();
  const chip = document.getElementById('lint-chip');
  ok('lint chip lists the issues', !!chip && !chip.hidden && /LINT/.test(chip.textContent));
  chip.click();
  ok('lint chip click selects the offender',
    S.selNodes.length === 1 && lintList.some(i => i.id === S.selNodes[0]));
  nodes = lintN;
  links = lintL;
  render();

  const TXT = [
    '# a comment',
    'dir: right',
    'zone Azure:',
    '  dir: down',
    '  card Gateway:',
    '    sub: entry point',
    '  card API',
    '  db Events:',
      '    brand: kafka',
      'db Postgres:',
      '  brand: postgres',
    '  tint: true',
    'Gateway -> API',
    'API -> Postgres: reads',
    'Gateway -- Events'
  ].join('\n');
  const TXT_ERRORS = [
    ['duplicate name', 'card A\ncard A'],
    ['unknown kind', 'widget A'],
    ['missing arrow target', 'card A\nA -> B'],
    ['tab indent', 'card A:\n\tsub: x'],
    ['unknown prop', 'card A:\n  sn: x'],
    ['nameless shape', 'card:']
  ];
  let tParse = null;
  try { tParse = parseText(TXT); }
  catch (e){ tParse = 'threw: ' + e.message; }
  const tOk = Array.isArray(tParse && tParse.shapes);
  const tShapes = tOk ? tParse.shapes : [];
  const tFind = name => tShapes.find(s => s.name === name) || { props:{} };
  ok('text parser reads shapes and props', tOk &&
     tShapes.length === 5 &&
     tFind('Gateway').kind === 'box' && tFind('Gateway').props.sub === 'entry point' &&
     tFind('Events').kind === 'store' && tFind('Events').props.brand === 'kafka' &&
     tFind('Postgres').props.tint === true &&
     tFind('Azure').kind === 'zone' && tFind('Azure').props.dir === 'down' &&
     tParse.dir === 'right');
  ok('text parser reads arrows', tOk && tParse.links.length === 3 &&
     tParse.links[0].from === 'Gateway' && tParse.links[0].to === 'API' &&
     tParse.links[1].label === 'reads' && tParse.links[2].head === false);
  ok('arrow motion accepts live',
     parseText('card A\ncard B\nA -> B:\n  motion: live').links[0].motion === 'live');
  ok('text parser reads arrow props',
     parseText('card A\ncard B\nA -> B:\n  color: "#4263EB"\n  dash: true\n  motion: dots')
       .links[0].color === '#4263EB' &&
     parseText('card A\ncard B\nA -> B:\n  dash: true').links[0].dash === true &&
     parseText('card A\ncard B\nA <-> B:\n  motion: both')
       .links.every(l => l.motion === 'both') &&
     parseText('card A\ncard B\ncard C\ncard D\nA -> B\nC -> D:\n  color: "#099268"')
       .links[0].color == null);
  ok('text arrow props reach the document', (() => {
    const d = textDoc('card A\ncard B\nA -> B:\n  color: "#4263EB"\n  motion: dashes\n  dash: true');
    const l = d.links[0];
    if (!(l.color === '#4263EB' && l.motion === 'dashes' && l.dash === true)) return false;
    const r = parseDoc(JSON.stringify(d));
    const rl = r.links[0];
    return rl.color === '#4263EB' && rl.motion === 'dashes' && rl.dash === true;
  })());
  let tArrowBad = 0;
  for (const [what, src] of [
    ['bad arrow colour', 'card A\ncard B\nA -> B:\n  color: red'],
    ['bad arrow motion', 'card A\ncard B\nA -> B:\n  motion: sideways'],
    ['bad arrow dash', 'card A\ncard B\nA -> B:\n  dash: maybe'],
    ['unknown arrow prop', 'card A\ncard B\nA -> B:\n  speed: fast'],
    ['shape under arrow', 'card A\ncard B\nA -> B:\n  card C']
  ]){
    let threw = '';
    try { parseText(src); } catch (e){ threw = e.message; }
    if (threw) tArrowBad++;
    else console.log('arrow error miss:', what);
  }
  ok('text parser rejects bad arrow props', tArrowBad === 5);
  ok('text parser reads colonless props',
     parseText('card A:\n  brand kafka\ncard B\nA -> B').shapes[0].props.brand === 'kafka');
  ok('text parser reads colour props',
     parseText('card A:\n  color: "#4263EB"\n  fill: "#F6B26B"\ncard B\nA -> B')
       .shapes[0].props.fill === '#F6B26B' &&
     parseText('zone Z:\n  color: "#F6B26B"\n  card A\ncard B\nA -> B')
       .shapes[0].props.color === '#F6B26B');
  let tBad = 0;
  for (const [what, src] of TXT_ERRORS){
    let threw = '';
    try { parseText(src); } catch (e){ threw = e.message; }
    if (threw) tBad++;
    else console.log('text error miss:', what);
  }
  ok('text parser rejects the six bad inputs', tBad === TXT_ERRORS.length);
  let tRound = null;
  try { tRound = parseDoc(JSON.stringify(textDoc(TXT))); }
  catch (e){ tRound = null; }
  ok('text document passes the trust boundary', !!tRound &&
     tRound.nodes.length === 5 && tRound.links.length === 3);
  const tZone = tRound && tRound.nodes.find(n => n.id === 'azure');
  const tInside = ['gateway','api','events'].every(idn => {
    const c = tRound.nodes.find(n => n.id === idn);
    return c.x >= tZone.x && c.y >= tZone.y &&
           c.x + c.w <= tZone.x + tZone.w && c.y + c.h <= tZone.y + tZone.h;
  });
  ok('text layout packs the zone around its children', !!tZone &&
     tZone.w > 300 && tZone.h > 200 && tInside);
  const tOver = (() => {
    const list = tRound.nodes.filter(n => n.kind !== 'zone');
    for (let i = 0; i < list.length; i++)
      for (let j = i + 1; j < list.length; j++){
        const a = list[i], b = list[j];
        if (a.x < b.x + b.w && b.x < a.x + a.w &&
            a.y < b.y + b.h && b.y < a.y + b.h) return true;
      }
    return false;
  })();
  ok('text layout never overlaps shapes', !tOver);
  const tFlow = textDoc('card A\ncard B\nA -> B');
  const tA = tFlow.nodes.find(n => n.title === 'A');
  const tB = tFlow.nodes.find(n => n.title === 'B');
  ok('text layout flows right by default', tB.x > tA.x && Math.abs(tB.y - tA.y) < 1);
  const tDown = textDoc('dir: down\ncard A\ncard B\nA -> B');
  const tDA = tDown.nodes.find(n => n.title === 'A');
  const tDB = tDown.nodes.find(n => n.title === 'B');
  ok('text layout flows down on request', tDB.y > tDA.y);
  const tSize = typeof textBounds === 'function' ? textBounds(tFlow) : null;
  const tEmptySize = typeof textBounds === 'function' ? textBounds({ nodes: [] }) : 'x';
  ok('text layout reports the canvas it used',
     !!tSize && tSize.w === Math.max(tA.x + tA.w, tB.x + tB.w) - Math.min(tA.x, tB.x) &&
     tSize.h === Math.max(tA.y + tA.h, tB.y + tB.h) - Math.min(tA.y, tB.y) &&
     tEmptySize === null);
  ok('a ribbon canvas is flagged as too wide',
     typeof textTooWide === 'function' &&
     textTooWide({ w: 6329, h: 962 }) &&
     !textTooWide({ w: 1716, h: 1250 }) &&
     !textTooWide({ w: 5272, h: 2188 }) &&
     !textTooWide({ w: 2122, h: 430 }) &&
     !textTooWide({ w: 3200, h: 2000 }) &&
     !textTooWide(null));
  const tLane = textDoc(
    'dir: right\ncard A\ncard B\ncard C\nA -> B\nB -> C\n' +
    'zone Planos:\n  lane: bottom\n  stretch: true\n  card P1\n  card P2\nP1 -> A');
  const laneZ = tLane.nodes.find(n => n.title === 'Planos');
  const lA = tLane.nodes.find(n => n.title === 'A');
  const lC = tLane.nodes.find(n => n.title === 'C');
  const lP1 = tLane.nodes.find(n => n.title === 'P1');
  const lP2 = tLane.nodes.find(n => n.title === 'P2');
  ok('a stretched lane spans the foot of the diagram',
     !!laneZ && laneZ.lane === 'bottom' &&
     laneZ.y > lA.y + lA.h && laneZ.y > lC.y + lC.h &&
     laneZ.x <= lA.x && laneZ.x + laneZ.w >= lC.x + lC.w &&
     lP1.x > laneZ.x && lP2.x + lP2.w < laneZ.x + laneZ.w &&
     lP2.x - (lP1.x + lP1.w) > TEXT_GAPX);
  const tTopLane = textDoc('card A\ncard B\nA -> B\nzone Plan:\n  lane: top\n  card T1');
  ok('lane top hangs a zone above the diagram',
     tTopLane.nodes.find(n => n.title === 'Plan').y <
     tTopLane.nodes.find(n => n.title === 'A').y);
  const tCompact = textDoc(
    'dir: right\ncard A\ncard B\ncard C\nA -> B\nB -> C\n' +
    'zone Governance:\n  lane: bottom\n  dir: right\n  card G1\n  card G2\n' +
    'zone Platform:\n  lane: bottom\n  dir: right\n  card P1\n  card P2');
  const cGov = tCompact.nodes.find(n => n.title === 'Governance');
  const cPlat = tCompact.nodes.find(n => n.title === 'Platform');
  const cA = tCompact.nodes.find(n => n.title === 'A');
  const cC = tCompact.nodes.find(n => n.title === 'C');
  const rowCenter = (cGov.x + cPlat.x + cPlat.w) / 2;
  const spineCenter = (cA.x + cC.x + cC.w) / 2;
  ok('compact lanes hug their cards and sit side by side',
     !!cGov && !!cPlat && Math.abs(cGov.y - cPlat.y) < 1 &&
     cPlat.x > cGov.x + cGov.w &&
     cGov.w < cC.x + cC.w - cA.x && cPlat.w < cC.x + cC.w - cA.x &&
     Math.abs(rowCenter - spineCenter) < 2);
  const laneDoc = parseDoc(JSON.stringify(tLane));
  const laneRound = laneDoc.nodes.find(n => n.id === 'planos');
  ok('lane survives the trust boundary',
     laneRound.lane === 'bottom' && laneRound.stretch === true);
  ok('lane round-trips back to text',
     /lane: bottom\n  stretch: true/.test(docToText(laneDoc).text));
  let tLaneBad = '';
  try { parseText('zone Z:\n  lane: sideways\n  card A'); } catch (e){ tLaneBad = e.message; }
  ok('text parser rejects a bad lane', /lane is bottom or top/.test(tLaneBad));
  const tDir = parseDoc(JSON.stringify(textDoc(
    'zone Z:\n  dir: right\n  card A\n  card B')));
  ok('a zone keeps its dir through the document',
     tDir.nodes.find(n => n.kind === 'zone').dir === 'right');
  ok('a zone dir round-trips back to text',
     /zone Z:\n  dir: right\n/.test(docToText(tDir).text));
  const tDirBad = parseDoc(JSON.stringify({
    format:'yoruma', version:1, links:[],
    nodes:[{ id:'z1', kind:'zone', title:'Z', x:0, y:0, w:200, h:120, dir:'sideways' }]
  }));
  ok('an unknown zone dir is dropped at the trust boundary',
     tDirBad.nodes[0].dir === undefined);
  const tBack = textDoc(
    'zone A:\n  card a1:\nzone B:\n  card b1:\nzone C:\n  card c1:\n' +
    'a1 -> b1:\nb1 -> c1:\nc1 -> a1:');
  const bkA = tBack.nodes.find(n => n.title === 'a1');
  const bkB = tBack.nodes.find(n => n.title === 'b1');
  const bkC = tBack.nodes.find(n => n.title === 'c1');
  ok('a back edge does not collapse the ranks behind it',
     bkA.x < bkB.x && bkB.x < bkC.x);
  const tEnter = textDoc(
    'card B\ncard A\ncard X\nX -> A:\nA -> B:\nB -> A:');
  const enX = tEnter.nodes.find(n => n.title === 'X');
  const enA = tEnter.nodes.find(n => n.title === 'A');
  const enB = tEnter.nodes.find(n => n.title === 'B');
  ok('a chain into a cycle keeps its own order',
     enX.x < enA.x && enA.x < enB.x);
  const tDrift = textDoc(
    'zone Fuentes:\n  card Gen\n  file A\n  file B\n  file C\n' +
    'Gen -> A\nGen -> B\nGen -> C');
  const drZ = tDrift.nodes.find(n => n.title === 'Fuentes');
  const drKids = tDrift.nodes.filter(n => n.title !== 'Fuentes');
  const drLo = Math.min(...drKids.map(n => n.x));
  const drHi = Math.max(...drKids.map(n => n.x + n.w));
  ok('a fan-out zone hugs its children instead of drifting right',
     drLo - drZ.x < TEXT_ZPAD + 1 && drZ.x + drZ.w - drHi < TEXT_ZPAD + 1);
  const tPin = textDoc('card A:\n  x: 500\n  y: 300\ncard B\nA -> B');
  const tWide = textDoc('card A:\n  w: 320\ncard B\nA -> B');
  ok('text layout honours a lone width',
     tWide.nodes[0].w === 320 && tWide.nodes[0].h === SIZE.box[1]);
  ok('text layout respects explicit coordinates',
     tPin.nodes[0].x === 500 && tPin.nodes[0].y === 300);
  ok('text layout is deterministic',
     JSON.stringify(textDoc(TXT)) === JSON.stringify(textDoc(TXT)));
  const tFan = textDoc('card A\ncard B\ncard C\nA -> B\nA -> C');
  const yCtr = (d, t) => {
    const n = d.nodes.find(x => x.title === t);
    return n.y + n.h / 2;
  };
  ok('text layout aligns shapes to their neighbours',
     Math.abs((yCtr(tFan, 'B') + yCtr(tFan, 'C')) / 2 - yCtr(tFan, 'A')) < 2 &&
     Math.abs(yCtr(textDoc('card A\ndb B\nA -> B'), 'A') -
              yCtr(textDoc('card A\ndb B\nA -> B'), 'B')) < 2);
  const tHead = textDoc('title: Mock Pipeline\nsubtitle: three sources\ncard A\ncard B\nA -> B');
  const hTitle = tHead.nodes.find(n => n.kind === 'heading');
  const hSub = tHead.nodes.find(n => n.kind === 'text');
  const hA = tHead.nodes.find(n => n.title === 'A');
  ok('text header renders title and subtitle above the diagram',
     !!hTitle && hTitle.title === 'Mock Pipeline' && hTitle.align === 'center' &&
     !!hSub && hSub.title === 'three sources' &&
     hTitle.y < hSub.y && hSub.y + hSub.h <= hA.y && hTitle.w >= hA.w);
  const hRound = parseDoc(JSON.stringify(tHead));
  ok('text header survives the trust boundary',
     hRound.nodes.filter(n => n.kind === 'heading').length === 1 &&
     hRound.nodes.filter(n => n.kind === 'text').length === 1);
  const keepHeadN = nodes, keepHeadL = links;
  nodes = hRound.nodes; links = [];
  const rfTitle = nodes.find(n => n.kind === 'heading');
  const rfA = nodes.find(n => n.title === 'A');
  const rfB = nodes.find(n => n.title === 'B');
  rfTitle.x = 0; rfTitle.w = 4000;
  rfA.x = 100; rfB.x = 300;
  fit();
  ok('fit re-fits the title box to the live content',
     rfTitle.w < 1000 && rfTitle.x === 100 &&
     rfTitle.x + rfTitle.w >= rfB.x + rfB.w);
  nodes = keepHeadN; links = keepHeadL;
  let tHeadBad = 0;
  for (const src of ['title:\ncard A', 'subtitle:\ncard A'])
    try { parseText(src); } catch (e){ tHeadBad++; }
  ok('text parser rejects an empty title or subtitle', tHeadBad === 2);
  const tTheme = textDoc('theme: data\ndb Orders\ncard Card A\nqueue Events\nOrders -> Card A');
  const thDb = tTheme.nodes.find(n => n.title === 'Orders');
  const thCard = tTheme.nodes.find(n => n.title === 'Card A');
  const thQ = tTheme.nodes.find(n => n.title === 'Events');
  ok('theme data tones shapes by kind',
     thDb.color === '#099268' && thQ.color === '#F76707' && thCard.color === null &&
     textDoc('db Orders\ncard Card A\nOrders -> Card A').nodes[0].color === null);
  const tHue = textDoc(
    'theme: data\nzone Phase:\n  color: "#4C9AF5"\n  card Src\n' +
    'db Plain\nqueue Q\nSrc -> Plain\nQ -> Plain\nSrc -> Q:\n  color: "#E03131"');
  ok('a themed arrow wears its source hue',
     tHue.links[0].color === '#4C9AF5' &&
     tHue.links[1].color === '#F76707' &&
     tHue.links[2].color === '#E03131' &&
     textDoc('db Store\ncard Box\nStore -> Box').links[0].color === null);
  const tHuePlain = textDoc(
    'zone Phase:\n  color: "#4C9AF5"\n  card Src\ncard Dst\nSrc -> Dst');
  ok('an arrow inherits an explicit zone hue without the theme',
     tHuePlain.links[0].color === '#4C9AF5' &&
     !/Src -> Dst:\n  color/.test(docToText(parseDoc(JSON.stringify(tHuePlain))).text));
  ok('a themed export keeps the theme and drops inherited arrow colours', (() => {
    const back = docToText(parseDoc(JSON.stringify(tHue))).text;
    return /theme: data/.test(back) &&
      !/Src -> Plain:\n  color/.test(back) &&
      !/Q -> Plain:\n  color/.test(back) &&
      /Src -> Q:\n  color: #E03131/.test(back);
  })());
  let thBad = 0;
  try { parseText('theme: neon\ncard A'); } catch (e){ thBad++; }
  ok('theme rejects unknown palettes', thBad === 1);

  setTimeout(() => {
    render();
    setTimeout(async () => {
      let saved = false;
      try {
        const raw = localStorage.getItem('yoruma.doc.v1');
        saved = !!raw && JSON.parse(raw).nodes.length === nodes.length;
      } catch (e){}
      ok('document saved', saved);

      const got = { dl: [], toasts: [], clip: [] };
      const realDownload = window.download, realToast = window.toast;
      window.download = (name, blob) => got.dl.push({ name, blob });
      window.toast = m => got.toasts.push(m);
      const realWrite = navigator.clipboard && navigator.clipboard.write;
      if (navigator.clipboard)
        navigator.clipboard.write = items => (got.clip.push(items), Promise.resolve());
      const btn = x => document.querySelector('#menu button[data-x="' + x + '"]');
      btn('webp').click();
      await new Promise(r => setTimeout(r, 250));
      btn('png-copy').click();
      await new Promise(r => setTimeout(r, 250));
      window.download = realDownload;
      window.toast = realToast;
      if (navigator.clipboard && realWrite) navigator.clipboard.write = realWrite;
      const wb = got.dl.find(d => d.name === 'yoruma.webp');
      const cp = got.clip[0] && got.clip[0][0];
      const dropKeepN = nodes, dropKeepL = links;
      nodes = []; links = []; render();
      const dt = new DataTransfer();
      dt.items.add(new File(['card Dropped\ncard Next\nDropped -> Next'], 'dropped.yaml',
        { type:'text/yaml' }));
      stage.dispatchEvent(new DragEvent('drop',
        { bubbles:true, cancelable:true, dataTransfer:dt }));
      await new Promise(r => setTimeout(r, 200));
      const droppedOk = nodes.some(n => n.title === 'Dropped') && nodes.some(n => n.title === 'Next');
      ok('dropping a text file opens it', droppedOk);
      nodes = dropKeepN; links = dropKeepL; render();

      const pasteKeepN = nodes, pasteKeepL = links;
      const pasteUndo = undoStack.length, pasteRedo = redoStack.length;
      nodes = []; links = []; render();
      const pdt = new DataTransfer();
      pdt.setData('text/plain', 'card Pasted\ncard Second\nPasted -> Second: goes');
      window.dispatchEvent(new ClipboardEvent('paste',
        { bubbles:true, cancelable:true, clipboardData:pdt }));
      await new Promise(r => setTimeout(r, 200));
      /* A yaml file is a document; anything else stays the shape clipboard. */
      const clippedBefore = clipboard;
      const pdt2 = new DataTransfer();
      pdt2.setData('text/plain', 'just a sentence');
      window.dispatchEvent(new ClipboardEvent('paste',
        { bubbles:true, cancelable:true, clipboardData:pdt2 }));
      await new Promise(r => setTimeout(r, 60));
      ok('pasting text opens it as a document',
         nodes.some(n => n.title === 'Pasted') && nodes.some(n => n.title === 'Second') &&
         links.some(l => l.label === 'goes'));
      ok('pasting prose leaves the canvas alone',
         nodes.length === 2 && clipboard === clippedBefore);
      nodes = pasteKeepN; links = pasteKeepL;
      undoStack.length = pasteUndo; redoStack.length = pasteRedo;
      render();

      /* Text opens on the open page; the rest of the document's pages stay. */
      const textKeepPages = pages, textKeepPage = pageId;
      const textKeepN = nodes, textKeepL = links, textKeepUid = uid;
      const textKeepView = { x:view.x, y:view.y, k:view.k };
      const textKeepMotion = S.motion;
      const textKeepUndo = undoStack.slice(), textKeepRedo = redoStack.slice();
      const textPageA = addPage('Text A');
      const textPageB = addPage('Text B');
      nodes.push({ id:'preText', kind:'box', title:'Before', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:0, y:0, w:180, h:100 });
      await openTextDoc('card Fresh\ncard Next\nFresh -> Next', 'fresh.yaml', true);
      ok('opening text replaces only the open page',
         pages.length === 3 && pageId === textPageB.id &&
         pages.some(p => p.id === textPageA.id) &&
         nodes.some(n => n.title === 'Fresh') && nodes.some(n => n.title === 'Next'));
      undo();
      ok('undo restores the page that text replaced',
         pages.length === 3 && pageId === textPageB.id &&
         nodes.some(n => n.title === 'Before') && !nodes.some(n => n.title === 'Fresh'));
      pages = textKeepPages; pageId = textKeepPage;
      nodes = textKeepN; links = textKeepL; uid = textKeepUid;
      S.motion = textKeepMotion;
      view.x = textKeepView.x; view.y = textKeepView.y; view.k = textKeepView.k;
      applyView();
      undoStack.length = 0; undoStack.push(...textKeepUndo);
      redoStack.length = 0; redoStack.push(...textKeepRedo);
      renderPages(); render(); saveNow(true);

      const RT_SRC = 'title: Round trip\nsubtitle: small\n' +
        'zone Zone A:\n  card First:\n    sub: one\n  file Second:\n' +
        'tile Run:\n  anim: poll\n  tint: true\n' +
        'First -> Second: reads\n  color: "#E03131"\n  dash: true\n';
      const rtMade = docToText(buildTextDoc(parseText(RT_SRC)));
      let rtBack = null;
      try { rtBack = parseText(rtMade.text); }
      catch (e){ rtBack = 'threw: ' + e.message; }
      ok('the document writes back as text',
         rtBack && rtBack.shapes && rtBack.shapes.length === 4 &&
         rtBack.byId.get('first').parent.name === 'Zone A' &&
         rtBack.shapes.find(s => s.id === 'first').props.sub === 'one' &&
         rtBack.links.length === 1 && rtBack.links[0].label === 'reads' &&
         rtBack.links[0].color === '#E03131' && rtBack.links[0].dash === true &&
         rtBack.root.props.title === 'Round trip' &&
         rtBack.root.props.subtitle === 'small' && rtMade.dropped === 0);

      const detachKeepN = nodes.slice(), detachKeepL = links.slice();
      const detachUndo = undoStack.length, detachRedo = redoStack.length;
      const detachCard = { id:'det1', kind:'box', title:'Iconed', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:200, y:2300, w:180, h:90, mono:true,
        logo:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' };
      nodes.push(detachCard); render();
      const wasLogo = detachCard.logo;
      detachIcon(detachCard);
      const loose = nodes[nodes.length - 1];
      ok('a detached icon becomes a logo the pointer can grab',
         nodes.length === detachKeepN.length + 2 && loose.kind === 'logo' &&
         loose.logo === wasLogo && loose.mono === true &&
         !detachCard.logo && !detachCard.mono && S.selNodes[0] === loose.id);
      const tintedCard = { id:'det2', kind:'box', title:'Tinted', sub:'', color:'#099268',
        tcolor:null, scolor:null, fs:1, x:200, y:2300, w:180, h:90, mono:true,
        logo:iconDataUri(iconByName('PostgreSQL')), clean:true };
      nodes = [tintedCard]; links = []; S.selNodes = [tintedCard.id]; render();
      const tintedLoose = detachIcon(tintedCard);
      render();
      const looseLogo = tintedLoose &&
        stage.querySelector(`g.node[data-id="${tintedLoose.id}"] [data-role="logo"]`);
      ok('detaching an icon keeps its colour',
         !!tintedLoose && tintedLoose.color === '#099268' && !!looseLogo &&
         looseLogo.innerHTML.includes('#099268'));
      const iconClickCard = { id:'ic1', kind:'box', title:'Icon click', sub:'', color:'#099268',
        tcolor:null, scolor:null, fs:1, x:200, y:2300, w:180, h:90, mono:true,
        logo:iconDataUri(iconByName('PostgreSQL')), clean:true };
      nodes = [iconClickCard]; links = []; S.selNodes = []; render();
      const icBox = ICON_BOXES.get('ic1');
      if (icBox){
        const icPt = { x: icBox.x + icBox.w/2, y: icBox.y + icBox.h/2 };
        send('pointerdown', icPt); send('pointerup', icPt);
      }
      const clickedIcon = nodes.find(n => n.kind === 'logo');
      const clickedLogo = clickedIcon &&
        stage.querySelector(`g.node[data-id="${clickedIcon.id}"] [data-role="logo"]`);
      ok('clicking an icon selects it without recolouring it',
         !!clickedIcon && S.selNodes[0] === clickedIcon.id &&
         clickedIcon.color === '#099268' && !!clickedLogo &&
         clickedLogo.innerHTML.includes('#099268'));
      nodes = detachKeepN; links = detachKeepL;
      undoStack.length = detachUndo; redoStack.length = detachRedo;
      render();

      const barCard = (id, logo) => ({ id, kind:'box', title:'I', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:100, y:100, w:180, h:90,
        ...(logo ? { logo, mono:true } : {}) });
      const barKeepN = nodes, barKeepL = links;
      nodes = [barCard('db1', wasLogo)]; links = []; S.selNodes = ['db1']; render();
      const detachShown = document.querySelector('#shaper [data-detach]').style.display !== 'none';
      nodes = [barCard('db2')]; links = []; S.selNodes = ['db2']; render();
      const detachHidden = document.querySelector('#shaper [data-detach]').style.display === 'none';
      ok('the shape bar only offers detach when there is an icon', detachShown && detachHidden);
      nodes = barKeepN; links = barKeepL; S.selNodes = []; render();

      const grabKeepN = nodes, grabKeepL = links;
      const grabUndo = undoStack.length, grabRedo = redoStack.length;
      const grabCard = { id:'gr1', kind:'box', title:'Grab me', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:300, y:2500, w:208, h:100,
        logo: wasLogo, mono:true };
      nodes = [grabCard]; links = []; S.selNodes = []; render();
      const ibox = ICON_BOXES.get('gr1');
      const onIcon = ibox ? { x: ibox.x + ibox.w/2, y: ibox.y + ibox.h/2 } : { x:0, y:0 };
      const grabTo = { x: onIcon.x + 140, y: onIcon.y + 60 };
      drag(onIcon, grabTo);
      const peeled = nodes.filter(n => n.kind === 'logo');
      /* The loose glyph must look like the one that was in the card: same
         apparent size, landing under the pointer that grabbed it. */
      ok('pressing the icon grabs it off the card in one gesture',
         !!ibox && peeled.length === 1 && !nodes.find(n => n.id === 'gr1').logo &&
         Math.abs(peeled[0].x + peeled[0].w/2 - grabTo.x) <= 2 &&
         Math.abs(peeled[0].y + peeled[0].h/2 - grabTo.y) <= 2 &&
         Math.abs(peeled[0].w * 0.86 - ibox.w) <= 2 &&
         S.selNodes[0] === peeled[0].id);
      S.selNodes = []; render();
      const bodyCard = { id:'gr2', kind:'box', title:'Body', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:300, y:2800, w:208, h:100,
        logo: wasLogo, mono:true };
      nodes = [bodyCard]; links = []; render();
      const bodyAt = { x: bodyCard.x + 150, y: bodyCard.y + 70 };
      drag(bodyAt, { x: bodyAt.x + 100, y: bodyAt.y });
      ok('a press away from the icon still moves the card whole',
         nodes.length === 1 && !!bodyCard.logo && bodyCard.x === 400);
      nodes = grabKeepN; links = grabKeepL;
      undoStack.length = grabUndo; redoStack.length = grabRedo;
      S.selNodes = []; render();

      ok('webp export and png clipboard copy',
         !!wb && wb.blob.type === 'image/webp' && got.toasts.includes('webp downloaded') &&
         !!cp && [...cp.types].includes('image/png') &&
         got.toasts.includes('image copied to clipboard'));
      ok('draw.io export is offered in the FILE menu',
         !!btn('drawio') && !!btn('drawio-image'));
      ok('the FILE menu offers the text back as yaml', !!btn('yaml'));

      const selKeepN = nodes, selKeepL = links;
      const selKeepSel = { nodes:S.selNodes.slice(), links:S.selLinks.slice() };
      nodes = [
        { id:'sa', kind:'box', title:'A', sub:'', color:null, tcolor:null, scolor:null,
          fs:1, x:100, y:100, w:180, h:100 },
        { id:'sb', kind:'box', title:'B', sub:'', color:null, tcolor:null, scolor:null,
          fs:1, x:400, y:100, w:180, h:100 },
        { id:'sc', kind:'box', title:'C', sub:'', color:null, tcolor:null, scolor:null,
          fs:1, x:800, y:400, w:180, h:100 }
      ];
      links = [{ id:'sk', from:'sa', to:'sb', label:'', color:null, motion:null, way:null }];
      S.selNodes = ['sa','sb']; S.selLinks = [];
      render();
      const selSvg = await buildSVG({ sel:true });
      const allSvg = await buildSVG();
      ok('the selection export carries only what is selected',
         /data-id="sa"/.test(selSvg) && /data-id="sb"/.test(selSvg) &&
         !/data-id="sc"/.test(selSvg) && /data-link="sk"/.test(selSvg) &&
         /data-id="sc"/.test(allSvg) && selSvg.length < allSvg.length);
      spotId = 'sa'; trace = { id:'sa', dir:'down', depth:0 };
      render();
      const dimSvg = await buildSVG();
      ok('focus and trace dimming stay out of the export',
         !/<g[^>]*opacity="\.(16|22)"/.test(dimSvg));
      spotId = null; trace = null; render();
      const dx = drawioXML();
      const dxImg = await drawioImageXML();
      ok('draw.io export maps the diagram and offers a picture',
         dx.includes('<mxGraphModel') && dx.includes('id="sa"') &&
         dx.includes('id="sk"') && dx.includes('edge="1"') &&
         dxImg.includes('shape=image') &&
         dxImg.includes('data:image/svg+xml;base64'));
      S.selNodes = selKeepSel.nodes; S.selLinks = selKeepSel.links;
      nodes = selKeepN; links = selKeepL; render();

      const ceN = nodes, ceL = links;
      const ceSel = { nodes:S.selNodes.slice(), links:S.selLinks.slice() };
      nodes = [
        { id:'cxa', kind:'box', title:'A', sub:'note', color:null, tcolor:null,
          scolor:null, fs:1, x:100, y:100, w:180, h:100, clean:true },
        { id:'cxb', kind:'box', title:'B', sub:'', color:null, tcolor:null,
          scolor:null, fs:1, x:500, y:100, w:180, h:100, clean:true }
      ];
      links = [{ id:'cxe', from:'cxa', to:'cxb', label:'SELECT', color:null,
        motion:null, lw:1.2, bends:[], proto:'PostgreSQL TCP',
        host:'127.0.0.1:55434' }];
      S.selNodes = []; S.selLinks = []; hoverLinkId = 'cxe'; render();
      const cleanSvg = await buildSVG();
      const cleanSvgDoc = new DOMParser().parseFromString(cleanSvg, 'image/svg+xml');
      const cleanSvgLabel = cleanSvgDoc.querySelector('g[data-link="cxe"] [data-role="label"]');
      const cleanSvgText = cleanSvgLabel
        ? Array.from(cleanSvgLabel.querySelectorAll('tspan')).map(x => x.textContent).join(' ')
        : '';
      ok('clean arrow details survive the svg export',
         /SELECT · PostgreSQL TCP · 127\.0\.0\.1:55434/.test(cleanSvgText) &&
         !cleanSvgDoc.querySelector('g[data-link="cxe"] [data-role="note-mark"]') &&
         !cleanSvgDoc.querySelector('g[data-link="cxe"] [data-role="link-hover-halo"]'));
      hoverLinkId = null;
      nodes = ceN; links = ceL;
      S.selNodes = ceSel.nodes; S.selLinks = ceSel.links; render();

      const keepN = nodes, keepL = links, keepMotion = S.motion;
      nodes = [
        { id:'sa', kind:'box', title:'A', sub:'', color:null, tcolor:null, scolor:null,
          fs:1, x:100, y:100, w:180, h:110 },
        { id:'sb', kind:'box', title:'B', sub:'', color:null, tcolor:null, scolor:null,
          fs:1, x:600, y:100, w:180, h:110 }
      ];
      links = [{ id:'sk', from:'sa', to:'sb', label:'', color:null, motion:'dots', way:null }];
      S.selNodes = []; S.selLinks = []; S.motion = 'off';
      render();
      const dotSvg = await buildSVG();
      links[0].motion = 'off';
      render();
      const plainSvg = await buildSVG();
      const badgeFrame = { id:'badgeF', kind:'frame', title:'S', members:[],
        step:1, x:100, y:100, w:10, h:10 };
      nodes.push(badgeFrame); render();
      const badgeSvg = await buildSVG();
      nodes.pop(); render();
      ok('step numbers stay out of the export', !/step-badge/.test(badgeSvg));
      ok('dots animate in the exported svg',
         /<animateMotion/.test(dotSvg) && /<mpath/.test(dotSvg) &&
         /yoruma-mp0/.test(dotSvg) && !/<animateMotion/.test(plainSvg));
      nodes = keepN; links = keepL; S.motion = keepMotion; render();

      const keepA = nodes, keepB = links;
      nodes = [{ id:'an1', kind:'tile', title:'Build', sub:'', color:null, tcolor:null,
        scolor:null, fill:null, fs:1, x:120, y:120, w:96, h:130, anim:'loading' }];
      links = []; S.selNodes = []; S.selLinks = [];
      render();
      const animSvg = await buildSVG();
      links = [];
      nodes = [{ id:'an1', kind:'tile', title:'Build', sub:'', color:null, tcolor:null,
        scolor:null, fill:null, fs:1, x:120, y:120, w:96, h:130 }];
      render();
      const stillSvg = await buildSVG();
      ok('an animated tile keeps its loop in the exported svg',
         /data-role="anim"/.test(animSvg) &&
         /repeatCount="indefinite"/.test(animSvg) &&
         !/data-role="anim"/.test(stillSvg));
      nodes = keepA; links = keepB; render();

      const times = [];
      for (let i = 0; i < 24; i++){
        const t = performance.now();
        render();
        times.push(performance.now() - t);
      }
      times.sort((a, b) => a - b);
      const median = times[Math.floor(times.length/2)];
      ok('render budget ' + median.toFixed(1) + 'ms', median < 16);

      const keepNodes = nodes, keepLinks = links;
      nodes = [];
      links = [];
      for (let i = 0; i < 200; i++){
        nodes.push({ id:'s'+i, kind:'box', title:'Node ' + i, sub:'sub', color:null,
          tcolor:null, scolor:null, fs:1, x:(i%20)*220, y:Math.floor(i/20)*140,
          w:180, h:90 });
        if (i) links.push({ id:'l'+i, from:'s'+(i-1), to:'s'+i, color:null,
          motion:'off', label:'', way:null });
      }
      const heavy = [];
      for (let i = 0; i < 10; i++){
        const t = performance.now();
        render();
        heavy.push(performance.now() - t);
      }
      heavy.sort((a, b) => a - b);
      const heavyMedian = heavy[Math.floor(heavy.length/2)];
      nodes = keepNodes;
      links = keepLinks;
      render();
      ok('heavy render ' + heavyMedian.toFixed(1) + 'ms', heavyMedian < 16);
      setPresent(false);
      fit();
      render();

      /* ---- minimap ---- */
      const keepMapN = nodes, keepMapL = links, keepMapMode = mapMode;
      const keepView = { x: view.x, y: view.y, k: view.k };
      nodes = [];
      links = [];
      for (let i = 0; i < 24; i++){
        nodes.push({ id:'mm'+i, kind:'box', title:'M'+i, sub:'', color:null,
          tcolor:null, scolor:null, fs:1, x:(i%4)*900, y:Math.floor(i/4)*500,
          w:200, h:100 });
      }
      setMapMode('auto'); setPresent(false); render();
      view.k = 1; view.x = -2000; view.y = -1500; applyView();
      ok('the minimap appears when the page is bigger than the screen',
         mapVisible() && !mapEl.classList.contains('off') &&
         mapCounts.nodes === nodes.length && mapCounts.links === links.length);
      const mapBefore = { x: view.x, y: view.y };
      const mr = mapCanvas.getBoundingClientRect();
      const at = { clientX: mr.left + mr.width/2, clientY: mr.top + mr.height/2 };
      mapEl.dispatchEvent(new PointerEvent('pointerdown', { ...at, bubbles:true,
        cancelable:true, button:0, buttons:1, pointerId:7, pointerType:'mouse' }));
      mapEl.dispatchEvent(new PointerEvent('pointerup', { ...at, bubbles:true,
        cancelable:true, button:0, buttons:0, pointerId:7, pointerType:'mouse' }));
      ok('dragging inside the minimap moves the view',
         view.x !== mapBefore.x || view.y !== mapBefore.y);
      const boxW0 = mapViewRect.w;
      zoomCenter(2);
      ok('the viewport box shrinks as the canvas zooms in',
         mapViewRect.w < boxW0);
      toggleMinimap();
      ok('one press hides a visible minimap',
         mapMode === 'off' && !mapVisible());
      toggleMinimap();
      ok('a second press brings it back', mapMode === 'on' && mapVisible());
      mapBtn.dispatchEvent(new MouseEvent('click', { bubbles:true, altKey:true }));
      ok('alt-click goes back to auto', mapMode === 'auto');
      document.body.classList.add('present'); syncMinimap();
      ok('present mode hides the minimap',
         mapEl.classList.contains('off') && !mapVisible());
      document.body.classList.remove('present');
      nodes = [{ id:'tiny1', kind:'box', title:'Tiny', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:0, y:0, w:120, h:60 }];
      links = []; fit(); render();
      ok('a diagram that already fits hides the minimap',
         !mapVisible() && mapEl.classList.contains('off'));

      const keepPMapN = nodes, keepPMapL = links;
      nodes = []; links = [];
      for (let i = 0; i < 200; i++){
        nodes.push({ id:'pw'+i, kind:'box', title:'P'+i, sub:'', color:null,
          tcolor:null, scolor:null, fs:1, x:(i%20)*240, y:Math.floor(i/20)*150,
          w:180, h:90 });
        if (i) links.push({ id:'pwl'+i, from:'pw'+(i-1), to:'pw'+i, color:null,
          motion:'off', label:'', way:null });
      }
      setMapMode('on');
      render();
      const mapTimes = [];
      for (let i = 0; i < 8; i++){
        const t = performance.now();
        render();
        mapTimes.push(performance.now() - t);
      }
      mapTimes.sort((a, b) => a - b);
      const mapMedian = mapTimes[Math.floor(mapTimes.length/2)];
      ok('the minimap keeps the render budget ' + mapMedian.toFixed(1) + 'ms',
         mapMedian < 16 && mapVisible());
      nodes = keepMapN; links = keepMapL; setMapMode(keepMapMode);
      view.x = keepView.x; view.y = keepView.y; view.k = keepView.k;
      applyView(); render();

      /* A note types like a text box: Enter starts a line, the box follows. */
      const keepTextN = nodes, keepTextL = links;
      const keepTextSel = S.selNodes.slice(), keepTextSelL = S.selLinks.slice();
      nodes = []; links = []; S.selNodes = []; S.selLinks = [];
      const note = { id:'nt1', kind:'text', title:'', sub:'', color:null,
        tcolor:null, scolor:null, fs:1, x:80, y:80, w:200, h:28 };
      nodes.push(note); render();
      editNode(note);
      edTitle.value = 'first\nsecond\nthird';
      commitEdit();
      const noteEl = stage.querySelector('g.node[data-id="nt1"] [data-role="title"]');
      ok('a note keeps its line breaks', !!noteEl &&
         noteEl.querySelectorAll('tspan').length === 3 &&
         noteEl.textContent === 'firstsecondthird');
      ok('a note grows to hold every line', note.h >= 80);
      ok('a long note is not linted as overflow',
         !lintIssues().some(x => x.id === 'nt1'));

      editNode(note);
      edTitle.value = 'edited';
      edTitle.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
      ok('Escape keeps what was typed in a note',
         note.title === 'edited' && editing === null);

      S.selNodes = ['nt1']; S.selLinks = []; render();
      const noteHandle = handles.find(x => x.kind === 'resize' && x.corner === 'se');
      const noteFs = note.fs, noteW = note.w, noteH = note.h;
      if (!noteHandle) ok('a note has corner handles', false);
      else {
        drag({ x:noteHandle.x, y:noteHandle.y },
             { x:note.x + (noteHandle.x - note.x)*1.6,
               y:note.y + (noteHandle.y - note.y)*1.6 });
        ok('dragging a note corner scales its text',
           note.fs > noteFs && note.w > noteW && note.h > noteH);
      }
      nodes = keepTextN; links = keepTextL;
      S.selNodes = keepTextSel; S.selLinks = keepTextSelL;
      render();

      const fails = R.filter(r => r.startsWith('FAIL')).length;
      const el2 = document.getElementById('help');
      el2.innerHTML = '<h3>Self test</h3>' + R.map(r =>
        `<div><span>${r.slice(0,4)}</span><span>${r.slice(6)}</span></div>`).join('')
        + `<div style="margin-top:8px"><span></span><span>${fails} failed of ${R.length}</span></div>`;
      el2.classList.add('on');
      document.title = fails + ' failed';
      console.log(R.join('\n'));
      setTimeout(() => {
        if (backup) localStorage.setItem('yoruma.doc.v1', backup);
        else localStorage.removeItem('yoruma.doc.v1');
      }, 1500);
    }, 700);
  }, 50);
}
