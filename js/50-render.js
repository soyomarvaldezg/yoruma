/* ---------- render ---------- */
let motionEls = [], handles = [];
let dimPrev = new Set(), dimNow = new Set();
const lenCache = new Map();
const DELTA_ADD = '#2F9E44', DELTA_MOVE = '#F08C00';

/* Compare state is a halo plus a badge, so a shape that is already green or
   amber keeps its own colour and the diff stays readable. */
function deltaBadge(g, n, st){
  const col = st === 'added' ? DELTA_ADD : st === 'removed' ? LINE : DELTA_MOVE;
  const cx = n.x + n.w - 4, cy = n.y - 4;
  const badge = mk('g', { 'data-role':'delta-badge', 'pointer-events':'none' });
  badge.appendChild(mk('circle', { cx, cy, r:7, fill:col, stroke:'#fff', 'stroke-width':1.5 }));
  const t = mk('text', { x:cx, y:cy + 4.5, 'text-anchor':'middle', fill:'#fff',
    'font-family':"'VD Sans',sans-serif", 'font-size':'11', 'font-weight':'700' });
  t.textContent = st === 'added' ? '+' : st === 'removed' ? '−'
    : st === 'edited' ? '~' : '→';
  badge.appendChild(t);
  g.appendChild(badge);
}

function tick(now){
  requestAnimationFrame(tick);
  tickFrame(now);
}
function tickFrame(now){
  if (!motionEls.length || document.hidden) return;
  if (document.body.classList.contains('present')) return;
  motionEls.forEach(m => {
    const t = (now * m.speed + m.phase) % 1;
    const p = m.path.getPointAtLength((m.dir < 0 ? 1 - t : t) * m.len);
    const el = m.el;
    el.setAttribute('cx', p.x);
    el.setAttribute('cy', p.y);
    el.setAttribute('r', m.base);
    el.setAttribute('opacity', '.9');
  });
}

function renderSoon(){
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => { rafPending = false; render(); });
}
function render(){
  const lite = !!(drag || resize);
  const cleanPage = pageIsClean();
  const presenting = document.body.classList.contains('present');
  deltaView = compareData();
  traceSet = traceData();
  viewport.innerHTML = '';
  const defs = mk('defs');
  const mkArrow = (id, fill) => {
    const m = mk('marker', { id, viewBox:'0 0 10 10', refX:'9.5', refY:'5',
      markerWidth:'12', markerHeight:'12', markerUnits:'userSpaceOnUse',
      orient:'auto-start-reverse' });
    m.appendChild(mk('path', { d:'M0 0 L10 5 L0 10 z', fill }));
    return m;
  };
  const markerId = c => 'ar' + String(c || LINE).replace('#','');
  const colors = new Set([LINE, FIBER]);
  ACCENTS.forEach(c => colors.add(c));
  links.forEach(l => {
    const c = colorAt(l.color);
    if (c) colors.add(c);
  });
  nodes.forEach(n => {
    const c = accentOf(n);
    if (c) colors.add(c);
  });
  colors.forEach(c => defs.appendChild(mkArrow(markerId(c), c)));
  viewport.appendChild(defs);

  nodes.filter(n => n.kind === 'frame').forEach(f => {
    const box = membersBox(f);
    if (box){ f.x = box.x; f.y = box.y; f.w = box.w; f.h = box.h; }
  });

  const world = mk('g');
  const focusZone = presentZoneId ? nodes.find(n => n.id === presentZoneId) : null;
  const spot = !focusZone && spotId ? byId(spotId) : null;
  const focusMembers = focusZone && focusZone.kind === 'frame'
    ? stepMembers(focusZone) : null;
  const traceOn = !focusZone && !!traceSet;
  const tracedZone = n => traceOn && n.kind === 'zone' &&
    nodes.some(m => m.kind !== 'zone' && traceSet.nodes.has(m.id) &&
      m.x >= n.x && m.y >= n.y && m.x + m.w <= n.x + n.w &&
      m.y + m.h <= n.y + n.h);
  const dimmed = n => {
    if (traceOn){
      if (n.kind === 'frame' || traceSet.nodes.has(n.id) || tracedZone(n)) return false;
      return true;
    }
    if (spot) return n !== spot && n.kind !== 'frame';
    if (!focusZone || n === focusZone || n.kind === 'frame') return false;
    if (focusMembers) return !focusMembers.has(n.id);
    return !(n.x >= focusZone.x && n.y >= focusZone.y &&
      n.x + n.w <= focusZone.x + focusZone.w &&
      n.y + n.h <= focusZone.y + focusZone.h);
  };

  nodes.filter(n => n.kind === 'zone').forEach(n => {
    const g = mk('g', { class:'node', 'data-id':n.id });
    if (isSelNode(n.id))
      g.appendChild(mk('rect', { x:n.x-2, y:n.y-2, width:n.w+4, height:n.h+4, rx:9,
        fill:'none', stroke:FIBER, 'stroke-width':1.4, 'stroke-dasharray':'3 3',
        'pointer-events':'none', class:'ui' }));
    g.appendChild(shape(n));
    if (tracedZone(n) && !traceSet.nodes.has(n.id)) g.setAttribute('opacity', '.45');
    else if (dimmed(n)){
      g.setAttribute('opacity', '.16');
      if (!dimPrev.has(n.id)) g.classList.add('dimmed');
      dimNow.add(n.id);
    }
    world.appendChild(g);
  });

  const drawn = [], liveQ = [];
  links.forEach(l => {
    const a = byId(l.from), b = byId(l.to);
    if (!a || !b) return;
    const pts = route(a, b, bendsOf(l), l);
    const d = rounded(pts, 7);
    const col = colorAt(l.color) || LINE;
    const selected = isSelLink(l.id);
    const hovered = cleanPage && !presenting && hoverLinkId === l.id;
    const mode = l.motion || S.motion;
    const animated = mode === 'dashes' || mode === 'both';
    const flow = animated;
    const live = mode === 'live' && !lite;
    const staticDash = l.dash === true && !animated && !live;
    const dir = l.head === false && l.headStart === true ? -1 : 1;
    const lw = l.lw || 1.5;
    const g = mk('g', { 'data-link':l.id });
    const ls = deltaView && deltaView.linkById.get(l.id);
    if (ls && (deltaView.hasChanges || ls !== 'unchanged'))
      g.setAttribute('data-delta', ls);

    g.appendChild(mk('path', { d, fill:'none', stroke:'transparent', 'stroke-width':16,
      'pointer-events':'stroke', class:'linkhit', 'data-link':l.id }));
    if (ls === 'added' || ls === 'rewired' || ls === 'edited')
      g.appendChild(mk('path', { d, fill:'none',
        stroke: ls === 'added' ? DELTA_ADD : DELTA_MOVE,
        'stroke-width': lw + 7, 'stroke-linecap':'round', opacity:'.22',
        'pointer-events':'none',
        ...(ls === 'rewired' ? { 'stroke-dasharray':'3 5' } : {}),
        'data-role':'delta-link-halo' }));
    if (hovered)
      g.appendChild(mk('path', { d, fill:'none', stroke: col,
        'stroke-width': lw + 8, 'stroke-linecap':'round', opacity:'.12',
        'pointer-events':'none', class:'ui', 'data-role':'link-hover-halo' }));
    g.appendChild(mk('path', { d, fill:'none', stroke: col || LINE,
      'stroke-width': selected ? Math.max(2.6, lw + 1.1) : lw, 'stroke-linecap':'round',
      'marker-end': l.head === false ? 'none' : `url(#${markerId(col || LINE)})`,
      'marker-start': l.headStart ? `url(#${markerId(col || LINE)})` : 'none',
      opacity: flow && !lite ? 0.22 : (live ? 0.3 : 1),
      ...(staticDash ? { 'stroke-dasharray':'7 5' } : {}),
      ...(flow ? { 'data-flow':'1' } : {}),
      ...(selected ? { 'data-sel':'1', 'data-lw':lw } : {}) }));
    if (flow && !lite)
      g.appendChild(mk('path', { d, fill:'none', stroke: col || LINE,
        'stroke-width': Math.max(1.6, lw + 0.7),
        'stroke-linecap':'butt', class:'march ui' + (dir < 0 ? ' rev' : ''),
        opacity:'.95', 'pointer-events':'none',
        'marker-end': l.head === false ? 'none' : `url(#${markerId(col || LINE)})`,
        'marker-start': l.headStart ? `url(#${markerId(col || LINE)})` : 'none' }));
    if (live){
      const halo = mk('path', { d, fill:'none', stroke: col || LINE,
        'stroke-width': lw + 6, 'stroke-linecap':'round', opacity:'.13',
        'pointer-events':'none', class:'ui comet-halo',
        'data-live':dir < 0 ? '-1' : '1' });
      const comet = mk('path', { d, fill:'none', stroke: col || LINE,
        'stroke-width': lw + 1.3, 'stroke-linecap':'round', opacity:'.95',
        'pointer-events':'none', class:'ui comet', 'data-live':dir < 0 ? '-1' : '1' });
      g.appendChild(halo);
      g.appendChild(comet);
      liveQ.push({ el: comet, halo, dir });
    }
    if (selected)
      g.appendChild(mk('path', { d, fill:'none', stroke:FIBER, 'stroke-width':1,
        'stroke-dasharray':'2 4', opacity:'.9', 'pointer-events':'none', class:'ui' }));
    if ((traceOn && !traceSet.links.has(l.id)) ||
        (spot && a !== spot && b !== spot) ||
        (focusZone && (focusMembers ? (dimmed(a) || dimmed(b)) : (dimmed(a) && dimmed(b))))){
      g.setAttribute('opacity', '.16');
      if (!dimPrev.has(l.id)) g.classList.add('dimmed');
      dimNow.add(l.id);
    }
    const k = l.fs || 1;
    const m = midPoint(pts);
    const vertical = Math.abs(pts[pts.length-1][0]-pts[0][0]) <
                     Math.abs(pts[pts.length-1][1]-pts[0][1]);
    const cleanLink = cleanPage && !presenting;
    /* Clean keeps the canvas quiet: the whole arrow text is a hover note,
       while classic and present show the joined label on the line. */
    const labelText = cleanLink ? '' : linkLabel(l);
    const lines = labelText
      ? wrapLines(labelText, (vertical ? 130 : 210)*k, 14*k, false, 4)
      : [];
    const hasNote = cleanLink && linkHasNote(l);
    const lh = 17*k;
    const x = vertical ? m.x + 12*k : m.x;
    const y = lines.length
      ? (vertical ? m.y + 4*k - (lines.length - 1)*lh/2
                  : m.y - 6*k - (lines.length - 1)*lh)
      : m.y;
    if (lines.length){
      const t = mk('text', { x, y, 'text-anchor': vertical ? 'start' : 'middle',
        'font-family':"'VD Sans',sans-serif", 'font-size':String(14*k),
        fill: colorAt(l.color) || MUTED,
        stroke:PAPER, 'stroke-width':'2.6', 'paint-order':'stroke',
        'pointer-events':'all', 'data-role':'label' });
      lines.forEach((ln, i) => {
        const sp = mk('tspan', { x, dy: i ? lh : 0 });
        sp.textContent = ln;
        t.appendChild(sp);
      });
      g.appendChild(t);
    }
    if (hasNote){
      const mx = vertical ? m.x + 12*k : m.x;
      const my = m.y - 10*k;
      const mark = mk('g', {
        transform:`translate(${mx.toFixed(2)},${my.toFixed(2)})`,
        fill:'none', stroke: colorAt(l.color) || MUTED, 'stroke-width':1,
        'stroke-linecap':'round', 'stroke-linejoin':'round',
        'data-role':'note-mark', 'pointer-events':'none'
      });
      mark.appendChild(mk('path', { d:'M-4 -5 H1 L4 -2 V5 H-4 Z' }));
      mark.appendChild(mk('path', { d:'M1 -5 V-2 H4 M-1.5 -1 H2 M-1.5 1.4 H2' }));
      g.appendChild(mark);
    }
    world.appendChild(g);
    drawn.push({ link:l, d, mode, col });
  });

  if (deltaView && deltaView.linksRemoved.length){
    const lg = mk('g', { 'data-role':'delta-link-ghosts' });
    deltaView.linksRemoved.forEach(l => {
      const a = deltaView.old.get(l.from), b = deltaView.old.get(l.to);
      if (!a || !b) return;
      const pts = route(a, b, bendsOf(l), l);
      lg.appendChild(mk('path', { d:rounded(pts, 7), fill:'none', stroke:LINE,
        'stroke-width':1.4, 'stroke-dasharray':'5 5', opacity:'.45',
        'pointer-events':'none', 'data-role':'delta-link-ghost' }));
    });
    world.appendChild(lg);
  }

  if (deltaView && deltaView.removed.length){
    const ghosts = mk('g', { 'data-role':'delta-ghosts' });
    deltaView.removed.forEach(n => {
      if (n.kind === 'frame') return;
      const zone = n.kind === 'zone';
      const g = mk('g', { class:'delta-ghost', 'data-id':n.id });
      g.appendChild(mk('rect', { x:n.x, y:n.y, width:n.w, height:n.h, rx:zone ? 10 : 6,
        fill:'none', stroke:LINE, 'stroke-width':1.4,
        'stroke-dasharray':zone ? '8 6' : '5 5',
        opacity:'.55', 'pointer-events':'none' }));
      if (n.title){
        const t = mk('text', { x:n.x+10, y:n.y+22, fill:MUTED,
          'font-family':"'VD Sans',sans-serif", 'font-size':'13',
          'font-weight':'600', opacity:'.75', 'pointer-events':'none',
          'data-role':'delta-ghost-label' });
        t.textContent = n.title.slice(0, 32);
        g.appendChild(t);
      }
      deltaBadge(g, n, 'removed');
      ghosts.appendChild(g);
    });
    world.appendChild(ghosts);
  }

  const nodesG = mk('g');
  nodes.filter(n => n.kind !== 'zone').forEach(n => {
    const g = mk('g', { class:'node', 'data-id':n.id });
    const st = deltaView && deltaView.byId.get(n.id);
    if (st && (deltaView.hasChanges || st !== 'unchanged'))
      g.setAttribute('data-delta', st);
    if (st === 'added' || st === 'moved' || st === 'edited'){
      g.appendChild(mk('rect', { x:n.x-3, y:n.y-3, width:n.w+6, height:n.h+6, rx:8,
        fill:'none', stroke: st === 'added' ? DELTA_ADD : DELTA_MOVE,
        'stroke-width':2, 'pointer-events':'none',
        ...(st === 'moved' ? { 'stroke-dasharray':'5 4' } : {}),
        'data-role':'delta-halo' }));
      deltaBadge(g, n, st);
    }
    if (isSelNode(n.id))
      g.appendChild(mk('rect', { x:n.x-2, y:n.y-2, width:n.w+4, height:n.h+4, rx:4,
        fill:'none', stroke:FIBER, 'stroke-width':1.4, 'stroke-dasharray':'3 3',
        'pointer-events':'none', class:'ui' }));
    g.appendChild(shape(n));
    drawText(g, n);
    if (dimmed(n)){
      g.setAttribute('opacity', '.22');
      if (!dimPrev.has(n.id)) g.classList.add('dimmed');
      dimNow.add(n.id);
    }
    nodesG.appendChild(g);
  });
  world.appendChild(nodesG);

  const zoneLabels = mk('g');
  nodes.filter(n => n.kind === 'zone').forEach(n => {
    const g = mk('g', { 'data-id':n.id });
    const st = deltaView && deltaView.byId.get(n.id);
    if (st && (deltaView.hasChanges || st !== 'unchanged'))
      g.setAttribute('data-delta', st);
    if (st === 'added' || st === 'moved' || st === 'edited'){
      g.appendChild(mk('rect', { x:n.x-4, y:n.y-4, width:n.w+8, height:n.h+8, rx:10,
        fill:'none', stroke: st === 'added' ? DELTA_ADD : DELTA_MOVE,
        'stroke-width':2, 'pointer-events':'none',
        ...(st === 'moved' ? { 'stroke-dasharray':'6 4' } : {}),
        'data-role':'delta-halo' }));
      deltaBadge(g, n, st);
    }
    drawText(g, n);
    if (tracedZone(n) && !traceSet.nodes.has(n.id)) g.setAttribute('opacity', '.45');
    else if (dimmed(n)) g.setAttribute('opacity', '.16');
    zoneLabels.appendChild(g);
  });
  world.appendChild(zoneLabels);

  dimPrev = dimNow; dimNow = new Set();

  viewport.appendChild(world);

  inked.forEach(s => viewport.appendChild(mk('path', {
    d: s.d, fill:'none', stroke: s.stroke, 'stroke-width': s.sw,
    'stroke-linecap':'round', 'stroke-linejoin':'round', opacity:'.95',
    'pointer-events':'none', class:'ui ink'
  })));

  motionEls = [];
  /* Presenting is a still picture: a dot crawling over a dimmed canvas reads
     as a flicker, so the ambient motion only runs while editing. */
  const still = document.body.classList.contains('present');
  if (!lite && !still) drawn.forEach(({ link, d, mode, col }) => {
    if (mode !== 'dots' && mode !== 'both') return;
    const c = mk('circle', { r:'2.8', opacity:'0',
      fill: col || FIBER, class:'ui' });
    viewport.appendChild(c);
    const ghost = mk('path', { d, fill:'none', stroke:'none', class:'ui' });
    viewport.appendChild(ghost);
    let len = lenCache.get(d);
    if (len == null){ len = ghost.getTotalLength(); lenCache.set(d, len); }
    const lw = link.lw || 1.5;
    const dir = link.head === false && link.headStart === true ? -1 : 1;
    motionEls.push({ id:link.id, path:ghost, el:c, len, dir,
      phase:(hash(link.id)%1000)/1000, speed:0.00022,
      base: S.dotSize * Math.max(0.85, Math.min(1.5, lw / 1.5)),
      seed:(hash(link.id)%97)/97 });
  });
  if (!lite && !still) liveQ.forEach(({ el, halo, dir }) => {
    const len = el.getTotalLength();
    if (!len) return;
    const tail = Math.round(Math.max(18, len * 0.16));
    const lap = Math.round(len + 1);
    const dash = `${tail} ${Math.max(1, lap - tail)}`;
    const dur = Math.max(1200, Math.round(len * 5));
    [el, halo].forEach(node => {
      node.setAttribute('stroke-dasharray', dash);
      node.setAttribute('data-lap', String(lap));
      node.setAttribute('data-dur', String(dur));
      try {
        node.animate(
          dir < 0 ? [{ strokeDashoffset: -lap }, { strokeDashoffset: 0 }]
                  : [{ strokeDashoffset: 0 }, { strokeDashoffset: -lap }],
          { duration: dur, iterations: Infinity, easing: 'linear' });
      } catch (e){}
    });
  });

  /* A step carries its number on the canvas, just outside its box. The badge
     is a UI element, so exports drop it and present mode hides it. */
  nodes.forEach(n => {
    if (n.kind !== 'frame' || n.step == null) return;
    const label = String(n.step);
    const r = Math.max(8, Math.min(14, 10/view.k)) * (label.length > 1 ? 1.2 : 1);
    const box = membersBox(n) || n;
    const cx = box.x + box.w + r*0.35, cy = box.y - r*0.35;
    const g = mk('g', { class:'ui step-badge', 'data-step-badge':n.id,
      'pointer-events':'none' });
    g.appendChild(mk('circle', { cx, cy, r, fill:'#08829C', stroke:'#FFFFFF',
      'stroke-width':Math.max(1, 1.4/view.k) }));
    const t = mk('text', { x:cx, y:cy + r*0.36, 'text-anchor':'middle',
      fill:'#FFFFFF', 'font-family':"'VD Code', monospace",
      'font-size':String(r*1.05), 'font-weight':'600' });
    t.textContent = label;
    g.appendChild(t);
    viewport.appendChild(g);
  });

  handles = [];
  const hs = 9/view.k;
  if (S.selNodes.length === 1){
    const n = byId(S.selNodes[0]);
    if (n && n.kind !== 'frame'){
      [['nw',n.x,n.y],['ne',n.x+n.w,n.y],['sw',n.x,n.y+n.h],['se',n.x+n.w,n.y+n.h]]
        .forEach(([k,hx,hy]) => {
          viewport.appendChild(mk('rect', { x:hx-hs/2, y:hy-hs/2, width:hs, height:hs,
            fill:'#fff', stroke:FIBER, 'stroke-width':1.5/view.k,
            'pointer-events':'none', class:'ui' }));
          handles.push({ kind:'resize', id:n.id, corner:k, x:hx, y:hy, r:hs });
        });
    }
  }

  const connIds = new Set();
  if (S.selNodes.length === 1) connIds.add(S.selNodes[0]);
  if (hoverId && !connIds.has(hoverId)) connIds.add(hoverId);
  connIds.forEach(id => {
    const n = byId(id);
    if (!n || n.kind === 'zone' || n.kind === 'line' || n.kind === 'arrow' || n.kind === 'image') return;
    const pts = [
      ['n', n.x+n.w/2, n.y, 0.5],
      ['s', n.x+n.w/2, n.y+n.h, 0.5],
      ['w', n.x, n.y+n.h/2, 0.5],
      ['e', n.x+n.w, n.y+n.h/2, 0.5],
      ['w', n.x, n.y, 0],
      ['e', n.x+n.w, n.y, 0],
      ['w', n.x, n.y+n.h, 1],
      ['e', n.x+n.w, n.y+n.h, 1]
    ];
    pts.forEach(([side, px, py, t]) => {
      const rr = 4.2/view.k;
      viewport.appendChild(mk('circle', { cx:px, cy:py, r:rr + 2/view.k, fill:'#fff',
        stroke:'none', 'pointer-events':'none', class:'ui' }));
      viewport.appendChild(mk('circle', { cx:px, cy:py, r:rr, fill:FIBER,
        stroke:'none', 'pointer-events':'none', class:'ui' }));
      handles.push({ kind:'newedge', id, side, t, x:px, y:py, r:9/view.k });
    });
  });
  if (S.selLinks.length === 1){
    const l = links.find(x => x.id === S.selLinks[0]);
    if (l){
      const a = byId(l.from), b = byId(l.to);
      if (a && b){
        const { p1, p2 } = anchors(a, b, l);
        [[p1,'from'],[p2,'to']].forEach(([p,end]) => {
          viewport.appendChild(mk('circle', { cx:p.x, cy:p.y, r:hs*0.6, fill:'#fff',
            stroke:FIBER, 'stroke-width':1.5/view.k, 'pointer-events':'none', class:'ui' }));
          handles.push({ kind:'linkend', id:l.id, end, x:p.x, y:p.y, r:hs * 1.7 });
        });
        const pts = route(a, b, bendsOf(l), l);
        /* A circle sits on each straight run: dragging it commits a corner
           there. Filled dots are the corners already committed. */
        for (let i = 1; i < pts.length; i++){
          const [x0, y0] = pts[i-1], [x1, y1] = pts[i];
          if (Math.hypot(x1 - x0, y1 - y0) < 30) continue;
          const sx = (x0 + x1)/2, sy = (y0 + y1)/2;
          viewport.appendChild(mk('circle', { cx:sx, cy:sy, r:hs*0.44, fill:'#fff',
            stroke:FIBER, 'stroke-width':1.3/view.k, 'pointer-events':'none', class:'ui' }));
          handles.push({ kind:'linkadd', id:l.id, seg:i, x:sx, y:sy, r:hs*0.9 });
        }
        bendsOf(l).forEach((bd, index) => {
          viewport.appendChild(mk('circle', { cx:bd.x, cy:bd.y, r:hs*0.7, fill:FIBER,
            stroke:'#fff', 'stroke-width':1.6/view.k, 'pointer-events':'none', class:'ui' }));
          handles.push({ kind:'linkway', id:l.id, index, x:bd.x, y:bd.y, r:hs });
        });
      }
    }
  }


  if (marquee){
    viewport.appendChild(mk('rect', {
      x:Math.min(marquee.x0,marquee.x1), y:Math.min(marquee.y0,marquee.y1),
      width:Math.abs(marquee.x1-marquee.x0), height:Math.abs(marquee.y1-marquee.y0),
      fill:'rgba(8,130,156,.08)', stroke:FIBER, 'stroke-width':1/view.k,
      'stroke-dasharray':`${5/view.k} ${3/view.k}`, 'pointer-events':'none', class:'ui'
    }));
  }

  document.body.dataset.tool = S.tool;
  /* SMIL loops (tiles) freeze with the rest of the ambient motion while
     presenting; the SVG timeline is unpaused again on exit. */
  const svg = viewport.ownerSVGElement;
  if (svg && svg.pauseAnimations){
    if (document.body.classList.contains('present')) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }
  syncHud();
  syncTracebar();
  /* The style bar is docked first: the loop strip has to see it to stay clear. */
  placeStylebar();
  placeShaper();
  placeLinkbar();
  if (typeof syncMinimap === 'function') syncMinimap();
  save();
  if (!lite) lintSoon();
}

