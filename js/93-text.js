/* ---------- text format (yaml subset in, document out) ---------- */
const TEXT_KINDS = {
  card:'box', box:'box', ellipse:'ellipse', zone:'zone',
  db:'store', database:'store', store:'store',
  queue:'queue', cloud:'cloud', file:'file', api:'api',
  shield:'shield', people:'people', agent:'agent', contract:'contract',
  dashboard:'dashboard', cube:'cube', table:'table', text:'text', heading:'heading',
  tile:'tile'
};
const SHAPE_PROPS = new Set(['sub','brand','icon','anim','speed','tint','band','solid','dash','stroke','sharp','size','fillmode','color','fill','align','x','y','w','h','stacked']);
const TEXT_DIRS = new Set(['right','down']);
const TEXT_LANES = new Set(['bottom','top']);
const TEXT_GAPX = 76, TEXT_GAPY = 44, TEXT_ZGAP = 36, TEXT_ZPAD = 24, TEXT_ZTOP = 44, TEXT_ZBOT = 26,
      TEXT_TITLEW = 12.5, TEXT_ORIGIN = 32;

const textErr = (no, msg) => new Error('line ' + no + ': ' + msg);
const textSlug = name => {
  const s = String(name || '').toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
  return s || null;
};
const textBool = (v, no, key) => {
  if (v === 'true') return true;
  if (v === 'false') return false;
  throw textErr(no, key + ' is true or false');
};
const textNum = (v, no, key) => {
  if (!/^-?\d+(\.\d+)?$/.test(v)) throw textErr(no, key + ' needs a number');
  return Number(v);
};
const textStr = v => {
  const s = String(v == null ? '' : v).trim();
  return s.length > 1 &&
    ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'")))
    ? s.slice(1, -1) : s;
};

function parseText(src){
  const lines = String(src || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  const root = { scope:'root', line:0, props:{}, children:[] };
  const stack = [{ indent:-1, node:root }];
  const shapes = [], links = [];
  const nameAt = new Map();

  const pushShape = (kindWord, name, no, kidsAt) => {
    if (!name) throw textErr(no, 'shape needs a name after “' + kindWord + '”');
    if (name.includes(':')) throw textErr(no, 'names cannot contain “:”');
    const kind = TEXT_KINDS[kindWord];
    const s = { scope: kind === 'zone' ? 'zone' : 'shape', line:no,
                kind, name, props:{}, children:[], parent: stack[stack.length-1].node };
    if (s.parent.scope === 'shape' || s.parent.scope === 'arrow')
      throw textErr(no, s.parent.scope === 'arrow'
        ? 'shapes cannot nest under arrows — put them at the top level or in a zone'
        : 'a shape cannot contain anything — indent it less or use a zone');
    if (nameAt.has(s.name))
      throw textErr(no, 'two shapes named “' + name + '” (first at line ' +
        nameAt.get(name).line + ')');
    nameAt.set(s.name, s);
    s.parent.children.push(s);
    shapes.push(s);
    stack.push({ indent: kidsAt, node: s });
  };

  lines.forEach((raw, i) => {
    const no = i + 1;
    if (!raw.trim() || /^\s*#/.test(raw)) return;
    if (/^[ \t]*\t/.test(raw)) throw textErr(no, 'use spaces, not tabs');
    const lead = raw.match(/^ */)[0].length;
    if (lead % 2) throw textErr(no, 'indentation must be two spaces per level');
    while (stack.length > 1 && stack[stack.length-1].indent !== null &&
           stack[stack.length-1].indent >= lead) stack.pop();
    const parent = stack[stack.length-1].node;
    const body = raw.slice(lead);
    const colonAt = body.indexOf(':');
    const head = (colonAt === -1 ? body : body.slice(0, colonAt)).trim();
    const propForm = colonAt !== -1 && head && !/\s/.test(head);

    if (propForm && !(head in TEXT_KINDS)){
      applyProp(parent, head, textStr(body.slice(colonAt + 1)), no);
      return;
    }

    const kw = head.split(/\s+/)[0];
    if (!(kw in TEXT_KINDS) && body.indexOf(':') === -1 &&
        (SHAPE_PROPS.has(kw) || kw === 'dir') &&
        (parent.scope === 'shape' || kw === 'dir')){
      applyProp(parent, kw, textStr(body.slice(kw.length)), no);
      return;
    }
    if (kw in TEXT_KINDS){
      let rest = body.slice(kw.length).trim();
      let kidsAt = Infinity;
      if (rest.endsWith(':')){ kidsAt = lead; rest = rest.slice(0, -1).trim(); }
      if (rest.includes(':')) throw textErr(no, 'names cannot contain “:”');
      pushShape(kw, rest, no, kidsAt);
      return;
    }

    if (/->|--/.test(body)){
      if (parent.scope !== 'root')
        throw textErr(no, 'arrows belong at the top level');
      const lineLinks = [];
      const seps = body.split(/(<->|->|--)/);
      if (seps.length < 3) throw textErr(no, 'cannot read that arrow');
      const mkArrow = (fromName, toName, label, headOn) => {
        const from = fromName.trim(), to = toName.trim();
        if (!from || !to) throw textErr(no, 'arrow needs two shapes');
        if (from.includes(':') || to.includes(':'))
          throw textErr(no, 'names cannot contain “:”');
        const l = { line:no, from, to, label: label || '', head: headOn };
        links.push(l);
        lineLinks.push(l);
      };
      for (let p = 1; p < seps.length; p += 2){
        let target = seps[p + 1] == null ? '' : seps[p + 1];
        let label = '';
        const lc = target.indexOf(':');
        if (lc !== -1){
          if (p + 2 < seps.length) throw textErr(no, 'only the last arrow takes a label');
          label = textStr(target.slice(lc + 1));
          target = target.slice(0, lc);
        }
        if (sep(seps, p) === '<->'){
          mkArrow(seps[p - 1], target, label, true);
          mkArrow(target, seps[p - 1], label, true);
        } else mkArrow(seps[p - 1], target, label, sep(seps, p) !== '--');
      }
      stack.push({ indent: lead, node: { scope:'arrow', links: lineLinks } });
      return;
    }

    throw textErr(no, 'expected “kind name”, got “' + body.slice(0, 40) + '”');
  });

  function sep(seps, p){ return seps[p]; }

  function applyProp(parent, key, value, no){
    if (parent.scope === 'arrow'){
      if (!['color','dash','motion','bend','proto','host'].includes(key))
        throw textErr(no, 'unknown arrow property “' + key +
          '” (arrows take color, dash, motion, bend, proto, host)');
      if (key === 'proto' || key === 'host'){
        if (!value) throw textErr(no, key + ' needs a value');
        parent.links.forEach(l => { l[key] = value.slice(0, 200); });
        return;
      }
      if (key === 'bend'){
        const nums = String(value).trim().split(/\s+/).map(Number);
        if (nums.length !== 2 || nums.some(v => !Number.isFinite(v)))
          throw textErr(no, 'bend needs two numbers: x y');
        parent.links.forEach(l => {
          const list = l.bends || (l.bends = []);
          if (list.length >= MAX_BENDS)
            throw textErr(no, 'an arrow takes at most ' + MAX_BENDS + ' bends');
          list.push({ x:nums[0], y:nums[1] });
        });
        return;
      }
      if (key === 'color'){
        if (!/^#[0-9a-fA-F]{6}$/.test(value)) throw textErr(no, 'color must be #RRGGBB');
      } else if (key === 'dash') value = textBool(value, no, key);
      else {
        if (!MODES.includes(value))
          throw textErr(no, 'motion is ' + MODES.join(', '));
      }
      parent.links.forEach(l => { l[key] = value; });
      return;
    }
    if (parent.scope !== 'shape'){
      if (parent.scope === 'root' && (key === 'title' || key === 'subtitle')){
        if (!value) throw textErr(no, key + ' needs a value');
        parent.props[key] = value.slice(0, 300);
        return;
      }
      if (parent.scope === 'root' && key === 'theme'){
        if (value !== 'data') throw textErr(no, 'theme is data');
        parent.props.theme = value;
        return;
      }
      if (parent.scope === 'root' && key === 'style'){
        if (value !== 'clean') throw textErr(no, 'style is clean');
        parent.props.style = value;
        return;
      }
      if (!['dir','color','fill','band','solid','dash','lane','stacked','stretch'].includes(key))
        throw textErr(no, parent.scope === 'zone'
          ? 'unknown property “' + key + '” (zones take dir, color, fill, band, solid, dash, lane, stacked, stretch)'
          : 'unknown setting “' + key + '”');
      if (key === 'dir'){
        if (!TEXT_DIRS.has(value)) throw textErr(no, 'dir is right or down');
      } else if (key === 'lane'){
        if (!TEXT_LANES.has(value)) throw textErr(no, 'lane is bottom or top');
      } else if (key === 'band' || key === 'solid' || key === 'dash' ||
                 key === 'stacked' || key === 'stretch'){
        parent.props[key] = textBool(value, no, key);
        return;
      } else {
        if (!/^#[0-9a-fA-F]{6}$/.test(value)) throw textErr(no, key + ' must be #RRGGBB');
      }
      parent.props[key] = value;
      return;
    }
    if (!SHAPE_PROPS.has(key)) throw textErr(no, 'unknown property “' + key + '”');
    if (!value) throw textErr(no, key + ' needs a value');
    if (key === 'sub' || key === 'brand' || key === 'icon')
      parent.props[key] = value.slice(0, 2000);
    else if (key === 'anim'){
      if (parent.kind !== 'tile')
        throw textErr(no, 'anim is for tiles — write “tile Name” and put anim under it');
      if (!ANIMS.includes(value))
        throw textErr(no, 'anim is ' + ANIMS.join(', '));
      parent.props.anim = value;
    }
    else if (key === 'speed'){
      if (parent.kind !== 'tile')
        throw textErr(no, 'speed is for tiles — write “tile Name” and put speed under it');
      const s = Number(value);
      if (!Number.isFinite(s) || s < 0.25 || s > 4)
        throw textErr(no, 'speed is a number from 0.25 to 4 (1 is the loop’s own tempo)');
      parent.props.speed = s;
    }
    else if (key === 'tint' || key === 'band' || key === 'solid' || key === 'dash' ||
             key === 'sharp' || key === 'stacked')
      parent.props[key] = textBool(value, no, key);
    else if (key === 'fillmode'){
      if (!['soft','solid'].includes(value))
        throw textErr(no, 'fillmode is soft or solid');
      parent.props.fillmode = value;
    }
    else if (key === 'stroke'){
      if (!['solid','dashed','dotted'].includes(value))
        throw textErr(no, 'stroke is solid, dashed or dotted');
      parent.props.stroke = value;
    }
    else if (key === 'size'){
      if (!['s','m','l','xl'].includes(value))
        throw textErr(no, 'size is s, m, l or xl');
      parent.props.size = value;
    }
    else if (key === 'color' || key === 'fill'){
      if (!/^#[0-9a-fA-F]{6}$/.test(value)) throw textErr(no, key + ' must be #RRGGBB');
      parent.props[key] = value;
    }
    else if (key === 'align'){
      if (!['left','center','right'].includes(value))
        throw textErr(no, 'align is left, center or right');
      parent.props.align = value;
    }
    else parent.props[key] = textNum(value, no, key);
  }

  if (!shapes.length) throw new Error('the text has no shapes');
  shapes.forEach(s => {
    s.id = textSlug(s.name);
    if (!s.id) throw textErr(s.line, '“' + s.name + '” needs a name made of letters');
  });
  const byId = new Map(shapes.map(s => [s.id, s]));
  if (byId.size !== shapes.length){
    const dup = shapes.find(s => shapes.filter(x => x.id === s.id).length > 1);
    throw textErr(dup.line, '“' + dup.name + '” and another shape share the id ' + dup.id);
  }
  links.forEach(l => {
    const a = nameAt.get(l.from), b = nameAt.get(l.to);
    if (!a) throw textErr(l.line, 'no shape named “' + l.from + '”');
    if (!b) throw textErr(l.line, 'no shape named “' + l.to + '”');
    l.fromId = a.id; l.toId = b.id;
  });
  return { shapes, links, dir: root.props.dir || 'right', root, byId };
}

const TEXT_TONES = {
  store:'#099268', cube:'#099268', table:'#099268',
  queue:'#F76707', file:'#4DABF7', dashboard:'#4263EB', api:'#4263EB',
  agent:'#AE3EC9', cloud:'#657486', people:'#657486', shield:'#657486',
  contract:'#657486'
};
const TEXT_HEADER_GAP = 20, TEXT_TITLE_W = 13.4, TEXT_SUB_W = 10,
      TEXT_TITLE_FS = 1.5, TEXT_SUB_FS = 0.78, TEXT_TITLE_H = 42, TEXT_SUB_H = 24;

function textPack(members, links, dir, byId){
  const inSet = new Map(members.map(m => [m.id, m]));
  const ownerWithin = id => {
    let s = byId.get(id);
    while (s && s.scope !== 'root'){
      if (inSet.has(s.id)) return inSet.get(s.id);
      s = s.parent;
    }
    return null;
  };
  const edges = [], seen = new Set();
  for (const l of links){
    const a = ownerWithin(l.fromId), b = ownerWithin(l.toId);
    if (!a || !b || a === b) continue;
    const key = a.id + '>' + b.id;
    if (!seen.has(key)){ seen.add(key); edges.push([a, b]); }
  }
  const rank = new Map(members.map(m => [m.id, 0]));
  const adj = new Map(members.map(m => [m.id, []]));
  const indeg = new Map(members.map(m => [m.id, 0]));
  edges.forEach(([a, b]) => { adj.get(a.id).push(b.id); indeg.set(b.id, indeg.get(b.id) + 1); });
  const decl = new Map(members.map((m, i) => [m.id, i]));
  const preds = new Map(members.map(m => [m.id, []]));
  edges.forEach(([a, b]) => preds.get(b.id).push(a.id));
  const done = new Set();
  const placed = id => preds.get(id).filter(p => done.has(p)).length;
  const queue = members.filter(m => !indeg.get(m.id)).map(m => m.id);
  /* A rejection path pointing upstream closes a cycle the queue cannot
     drain, which would leave the stalled members at rank 0 and stack the
     spine on top of itself. Break the cycle at the stalled member whose
     upstream is already settled — most placed predecessors, then fewest
     waiting ones — and skip edges into members already placed so the back
     edge never shoves ranks around. */
  while (queue.length || done.size < members.length){
    const u = queue.length ? queue.shift()
      : members.filter(m => !done.has(m.id))
        .sort((a, b) => (placed(b.id) - placed(a.id)) ||
          (indeg.get(a.id) - indeg.get(b.id)) ||
          (decl.get(a.id) - decl.get(b.id)))[0].id;
    done.add(u);
    for (const v of adj.get(u)){
      indeg.set(v, indeg.get(v) - 1);
      if (done.has(v)) continue;
      rank.set(v, Math.max(rank.get(v), rank.get(u) + 1));
      if (!indeg.get(v)) queue.push(v);
    }
  }
  const byRank = new Map();
  members.forEach(m => {
    if (!byRank.has(rank.get(m.id))) byRank.set(rank.get(m.id), []);
    byRank.get(rank.get(m.id)).push(m);
  });
  const down = dir === 'down';
  const ranks = [...byRank.keys()].sort((a, b) => a - b);
  const order = new Map();
  ranks.forEach(r => byRank.get(r).forEach((m, i) => order.set(m.id, i)));
  const nbrs = new Map(members.map(m => [m.id, []]));
  edges.forEach(([a, b]) => { nbrs.get(a.id).push(b.id); nbrs.get(b.id).push(a.id); });
  for (let sweep = 0; sweep < 4; sweep++){
    const seq = sweep % 2 ? [...ranks].reverse() : ranks;
    for (const r of seq){
      const row = byRank.get(r);
      const score = new Map(row.map(m => {
        const ns = nbrs.get(m.id);
        return [m.id, ns.length
          ? ns.reduce((sum, id) => sum + order.get(id), 0) / ns.length
          : order.get(m.id)];
      }));
      row.sort((a, b) =>
        (score.get(a.id) - score.get(b.id)) || (order.get(a.id) - order.get(b.id)));
      row.forEach((m, i) => order.set(m.id, i));
    }
  }
  let cursorAlong = 0, spanMax = 0;
  const gapAlong = down ? TEXT_GAPY : TEXT_GAPX;
  const gapCross = down ? TEXT_GAPX : TEXT_GAPY;
  const cursor = {}, cellAt = {};
  ranks.forEach(r => {
    const row = byRank.get(r);
    const cell = Math.max(...row.map(m => down ? m._h : m._w));
    const lane = row.every(m => m.kind === 'zone') ? TEXT_ZGAP : gapAlong;
    cellAt[r] = cell;
    cursor[r] = cursorAlong;
    cursorAlong += cell + lane;
  });
  cursorAlong = Math.max(0, cursorAlong -
    (ranks.length && byRank.get(ranks[ranks.length - 1]).every(m => m.kind === 'zone')
      ? TEXT_ZGAP : gapAlong));
  const crossAt = new Map();
  ranks.forEach(r => {
    let c = 0;
    byRank.get(r).forEach(m => {
      crossAt.set(m.id, c);
      c += (down ? m._w : m._h) + gapCross;
    });
  });
  const sizeCross = m => down ? m._w : m._h;
  const crossCenter = id => crossAt.get(id) + sizeCross(byId.get(id)) / 2;
  for (let sweep = 0; sweep < 4; sweep++){
    const seq = sweep % 2 ? [...ranks].reverse() : ranks;
    for (const r of seq){
      const row = byRank.get(r);
      const want = new Map(row.map(m => {
        const ns = nbrs.get(m.id);
        return [m.id, ns.length
          ? ns.reduce((sum, id) => sum + crossCenter(id), 0) / ns.length
          : crossCenter(m.id)];
      }));
      let c = 0;
      row.forEach(m => {
        const s = sizeCross(m);
        const x = Math.max(c, want.get(m.id) - s / 2);
        crossAt.set(m.id, x);
        c = x + s + gapCross;
      });
      for (let i = row.length - 1; i >= 0; i--){
        const m = row[i], s = sizeCross(m);
        const hi = i + 1 < row.length
          ? crossAt.get(row[i + 1].id) - s - gapCross : Infinity;
        crossAt.set(m.id,
          Math.max(crossAt.get(m.id), Math.min(want.get(m.id) - s / 2, hi)));
      }
    }
  }
  /* The sweeps only ever push a shape rightward (the reverse pass clamps with
     max), so a fan-out can ratchet a whole row away from the origin and leave
     dead space inside the zone. Slide the pack back so its left edge is 0. */
  const minCross = Math.min(...[...crossAt.values()]);
  if (minCross > 0)
    crossAt.forEach((v, k) => crossAt.set(k, v - minCross));
  ranks.forEach(r => {
    byRank.get(r).forEach(m => {
      const p = crossAt.get(m.id);
      const along = cursor[r] + (cellAt[r] - (down ? m._h : m._w)) / 2;
      m.rel = down ? { x:p, y:along } : { x:along, y:p };
      spanMax = Math.max(spanMax, p + sizeCross(m));
    });
  });
  return down ? { w: spanMax, h: cursorAlong } : { w: cursorAlong, h: spanMax };
}

const textNorm = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
function wrapFits(text, maxW, size, mono, maxLines){
  const norm = textNorm(text);
  if (!norm) return { ok:true, lines:[] };
  const per = size * (mono ? 0.66 : 0.58);
  const lines = wrapLines(norm, maxW, size, mono, maxLines);
  return {
    ok: lines.join(' ') === norm &&
        lines.every(ln => ln.length * per <= maxW + 0.01),
    lines
  };
}
const TEXT_FIT_SKIP = new Set(['text','heading','logo','tile','line','arrow','image','frame','zone']);
function textFitsShape(s, w, h){
  const sub = textNorm(s.props.sub);
  const k = nodeScale({ kind:s.kind, w, h });
  if (GLYPHS.includes(s.kind)){
    const maxW = w - 20;
    return wrapFits(s.name, maxW, 18*k, false, 1).ok &&
      (!sub || wrapFits(sub, maxW, 14.5*k, false, 1).ok);
  }
  if (s.kind === 'table'){
    if (textNorm(s.name).length * 16*k * 0.66 > w - 24) return false;
    return !sub || wrapFits(sub, w - 28, 15*k, false, 3).ok;
  }
  const icon = !!(s.props.icon || s.props.brand);
  const indent = icon ? 60*k : 0;
  const maxW = Math.max(20, w - 26 - indent);
  const tf = wrapFits(s.name, maxW, 18*k, !sub, 2);
  const sf = sub ? wrapFits(sub, maxW, 15.5*k, false, 2) : { ok:true, lines:[] };
  if (!tf.ok || !sf.ok) return false;
  const needH = tf.lines.length*21*k +
    (sf.lines.length ? sf.lines.length*19.5*k + 3 + 5 : 0) + 18*k;
  return needH <= h + 0.01;
}
function textFitWidth(s){
  if (TEXT_FIT_SKIP.has(s.kind)) return 0;
  const dw = SIZE[s.kind][0];
  const h = s.props.h != null ? s.props.h : SIZE[s.kind][1];
  const cap = 420;
  if (textFitsShape(s, dw, h)) return dw;
  if (!textFitsShape(s, cap, h)) return cap;
  let lo = dw, hi = cap;
  for (let i = 0; i < 16; i++){
    const mid = (lo + hi) / 2;
    if (textFitsShape(s, mid, h)) hi = mid; else lo = mid;
  }
  return Math.ceil(hi);
}

const TEXT_CLEAN_W = 140, TEXT_CLEAN_H = 104;
function cleanCardWidth(s){
  if (s.props.w != null) return s.props.w;
  const fits = w => wrapFits(s.name, w - 24, 14.5, false, 2).ok;
  let lo = TEXT_CLEAN_W, hi = 260;
  if (fits(lo)) return lo;
  if (!fits(hi)) return hi;
  for (let i = 0; i < 14; i++){
    const mid = (lo + hi) / 2;
    if (fits(mid)) hi = mid; else lo = mid;
  }
  return Math.ceil(hi);
}

function textSize(s, rootDir, byId, links, clean){
  if (s.kind !== 'zone'){
    if (clean && CLEAN_KINDS.has(s.kind)){
      s._w = cleanCardWidth(s);
      s._h = s.props.h != null ? s.props.h : TEXT_CLEAN_H;
      return;
    }
    const w = s.props.w != null
      ? s.props.w
      : Math.max(SIZE[s.kind][0], textFitWidth(s));
    s._w = w;
    s._h = s.props.h != null ? s.props.h : SIZE[s.kind][1];
    return;
  }
  s.children.forEach(c => textSize(c, rootDir, byId, links, clean));
  const pad = clean ? 20 : TEXT_ZPAD;
  const top = clean ? 34 : TEXT_ZTOP;
  const bot = clean ? 22 : TEXT_ZBOT;
  const kids = s.children.filter(c => !(c.props.x != null && c.props.y != null));
  const bb = textPack(kids, links, s.props.dir || 'down', byId);
  kids.forEach(c => { c.rel.x += pad; c.rel.y += top; });
  if (!kids.length){ s._w = SIZE.zone[0]; s._h = SIZE.zone[1]; return; }
  s._w = Math.max(bb.w + pad * 2, s.name.length * (clean ? 8.2 : TEXT_TITLEW) + 24);
  s._h = bb.h + top + bot;
}

function buildTextDoc(model){
  const rootDir = model.dir;
  const clean = model.root.props.style === 'clean';
  model.shapes.forEach(s => textSize(s, rootDir, model.byId, model.links, clean));
  const unpinned = c => !(c.props.x != null && c.props.y != null);
  const laneOf = s => s.kind === 'zone' && unpinned(s) ? s.props.lane : null;
  const topAll = model.root.children.filter(unpinned);
  const lanes = {
    bottom: topAll.filter(s => laneOf(s) === 'bottom'),
    top: topAll.filter(s => laneOf(s) === 'top')
  };
  const top = topAll.filter(s => !laneOf(s));
  const bb = textPack(top, model.links, rootDir, model.byId);
  /* Lanes skip the ranking and hang below or above the spine. Compact lanes
     hug their cards and sit side by side, centered under the diagram; a
     `stretch: true` lane spans the spine width instead and spreads its row
     edge to edge for a cross-cutting plane. */
  const laneStretch = s => s.props.stretch === true;
  const stretched = [...lanes.bottom, ...lanes.top].filter(laneStretch);
  const laneW = Math.max(bb.w, ...stretched.map(s => s._w));
  const stretch = s => {
    const extra = laneW - s._w;
    if (extra <= 0) return;
    const kids = s.children.filter(unpinned);
    s._w = laneW;
    if (!kids.length) return;
    const row = kids.every(c => Math.abs(c.rel.y - kids[0].rel.y) < 1);
    if (!row) return;
    if (kids.length === 1){ kids[0].rel.x += extra / 2; return; }
    const by = [...kids].sort((a, b) => a.rel.x - b.rel.x);
    by.forEach((c, i) => { c.rel.x += extra * i / (by.length - 1); });
  };
  const laneRows = list => {
    const rows = [];
    list.forEach(s => {
      if (laneStretch(s)) rows.push([s]);
      else {
        const last = rows[rows.length - 1];
        if (last && !laneStretch(last[0])) last.push(s);
        else rows.push([s]);
      }
    });
    return rows;
  };
  let below = bb.h + TEXT_ZGAP;
  let above = -TEXT_ZGAP;
  const placeLanes = (list, side) => {
    laneRows(list).forEach(row => {
      if (row.length === 1 && laneStretch(row[0])){
        const s = row[0];
        stretch(s);
        s.rel = side === 'bottom' ? { x:0, y:below } : { x:0, y:above - s._h };
        if (side === 'bottom') below += s._h + TEXT_ZGAP;
        else above = s.rel.y - TEXT_ZGAP;
        return;
      }
      const rowW = row.reduce((sum, s) => sum + s._w, 0) + TEXT_ZGAP * (row.length - 1);
      const rowH = Math.max(...row.map(s => s._h));
      let x = (bb.w - rowW) / 2;
      const y = side === 'bottom' ? below : above - rowH;
      row.forEach(s => {
        s.rel = { x, y: y + (rowH - s._h) / 2 };
        x += s._w + TEXT_ZGAP;
      });
      if (side === 'bottom') below += rowH + TEXT_ZGAP;
      else above = y - TEXT_ZGAP;
    });
  };
  placeLanes(lanes.bottom, 'bottom');
  placeLanes(lanes.top, 'top');
  const place = (s, ox, oy) => {
    if (s.props.x != null && s.props.y != null){ s._x = s.props.x; s._y = s.props.y; }
    else { s._x = ox + s.rel.x; s._y = oy + s.rel.y; }
    if (s.kind === 'zone') s.children.forEach(c => place(c, s._x, s._y));
  };
  model.root.children.forEach(c => place(c, TEXT_ORIGIN, TEXT_ORIGIN));

  const theme = model.root.props.theme === 'data' ? TEXT_TONES : null;
  const nodes = [], brands = [];
  const emit = s => {
    const p = s.props;
    const tone = theme && s.kind !== 'zone' ? theme[s.kind] : null;
    const n = {
      id: s.id, kind: s.kind, title: s.name, sub: p.sub || '',
      color: p.color || tone || null, tcolor: null, scolor: null, fill: null, fs: 1,
      x: Math.round(s._x), y: Math.round(s._y), w: Math.round(s._w), h: Math.round(s._h)
    };
    if (p.tint) n.tint = true;
    if (clean) n.clean = true;
    if (p.anim) n.anim = p.anim;
    if (p.speed != null && p.speed !== 1) n.speed = p.speed;
    if (p.stacked) n.stacked = true;
    if (p.band) n.band = true;
    if (p.lane) n.lane = p.lane;
    if (p.stretch) n.stretch = true;
    if (p.dir) n.dir = p.dir;
    if (p.solid) n.solid = true;
    if (p.dash) n.dash = true;
    if (p.sharp) n.sharp = true;
    if (p.stroke) n.stroke = p.stroke;
    if (p.fillmode === 'solid') n.fillmode = 'solid';
    if (p.size) n.sw = { s:0.6, m:1.2, l:2.2, xl:3.4 }[p.size];
    if (p.fill) n.fill = p.fill;
    if (p.align) n.align = p.align;
    if (p.brand) brands.push({ id: s.id, brand: p.brand });
    nodes.push(n);
    if (s.kind === 'zone') s.children.forEach(emit);
  };
  model.root.children.forEach(emit);

  /* An arrow wears its source's hue: the shape's own colour first, then the
     zone it lives in (the phase), then — with a theme active — the role tone.
     That answers "where does this come from" without hand-painting arrows;
     an explicit arrow colour still wins. */
  const nodeColor = new Map(nodes.map(n => [n.id, n.color]));
  const sourceHue = id => {
    for (let s = model.byId.get(id); s; s = s.parent)
      if (s.props && s.props.color) return s.props.color;
    return nodeColor.get(id) || null;
  };

  const links = model.links.map((l, i) => {
    const out = { id: 'e' + (i + 1), from: l.fromId, to: l.toId, label: l.label,
      color: l.color || (clean ? null : sourceHue(l.fromId)) || null,
      motion: l.motion || null, bends: l.bends || [] };
    if (clean) out.lw = 1.2;
    if (l.head === false) out.head = false;
    if (l.dash) out.dash = true;
    if (l.proto) out.proto = l.proto;
    if (l.host) out.host = l.host;
    return out;
  });

  const rp = model.root.props;
  if (rp.title || rp.subtitle){
    const titleFS = clean ? 0.8 : TEXT_TITLE_FS;
    const subFS = clean ? 0.62 : TEXT_SUB_FS;
    const titleH = clean ? 28 : TEXT_TITLE_H;
    const subH = clean ? 20 : TEXT_SUB_H;
    const gap = clean ? 2 : 6;
    const headerGap = clean ? 12 : TEXT_HEADER_GAP;
    const left = Math.min(...nodes.map(n => n.x));
    const w = Math.max(
      Math.max(...nodes.map(n => n.x + n.w)) - left,
      rp.title ? Math.round(rp.title.length * (clean ? 9.5 : TEXT_TITLE_W * TEXT_TITLE_FS)) + 24 : 0,
      rp.subtitle ? Math.round(rp.subtitle.length * (clean ? 6.4 : TEXT_SUB_W * TEXT_SUB_FS)) + 24 : 0,
      270);
    const block = (rp.title ? titleH : 0) + (rp.subtitle ? subH : 0) +
      (rp.title && rp.subtitle ? gap : 0);
    const dy = block + headerGap;
    nodes.forEach(n => { n.y += dy; });
    const uid = base => {
      let id = base, i = 2;
      while (model.byId.has(id)) id = base + '-' + i++;
      return id;
    };
    const header = [];
    if (rp.title) header.push({
      id: uid('doc-title'), kind: 'heading', title: rp.title, sub: '',
      color: null, tcolor: null, scolor: null, fill: null, fs: titleFS,
      x: left, y: TEXT_ORIGIN, w, h: titleH, align: 'center',
      ...(clean ? { clean:true } : {})
    });
    if (rp.subtitle) header.push({
      id: uid('doc-subtitle'), kind: 'text', title: rp.subtitle, sub: '',
      color: null, tcolor: LINE, scolor: null, fill: null, fs: subFS,
      x: left, y: TEXT_ORIGIN + (rp.title ? titleH + gap : 0), w, h: subH,
      align: 'center', ...(clean ? { clean:true } : {})
    });
    nodes.unshift(...header);
  }
  return { format:'yoruma', version:1, motion:'off', view:null, nodes, links };
}

function textDoc(text){ return buildTextDoc(parseText(text)); }

/* The canvas a laid-out text document occupies, so a check can print its
   size. A ribbon wider than 3000px and more than three times its height
   usually means a stage zone's unlinked cards packed into a row: the zone
   needs `dir: right` to stack them in a column instead. */
function textBounds(doc){
  const shapes = ((doc && doc.nodes) || []).filter(n => n.kind !== 'frame');
  if (!shapes.length) return null;
  const minX = Math.min(...shapes.map(n => n.x));
  const minY = Math.min(...shapes.map(n => n.y));
  const maxX = Math.max(...shapes.map(n => n.x + n.w));
  const maxY = Math.max(...shapes.map(n => n.y + n.h));
  return { w: Math.round(maxX - minX), h: Math.round(maxY - minY) };
}
function textTooWide(size){
  return !!size && size.w > 3000 && size.w > size.h * 3;
}

/* Would this text open as a document? A paste asks before it takes over the
   canvas, so the answer has to be cheap and honest: the parser is the judge. */
function isTextDoc(text){
  try { return parseText(text).shapes.length > 0; }
  catch (e){ return false; }
}

/* ---------- document to text ---------- */
/* The way back: a document becomes the file it came from, so a diagram edited
   on the canvas can leave as text again. Two things have no spelling in the
   format — pin positions and per-shape text and stroke colours — and the
   packer lays the file out again, so the picture comes back re-packed rather
   than pixel-frozen. Kinds the format cannot name (a loose logo, an image, a
   frame, a bare line) are left out and counted. */
const TEXT_WORDS = {
  box:'card', store:'db', ellipse:'ellipse', zone:'zone', file:'file', queue:'queue',
  cloud:'cloud', api:'api', shield:'shield', people:'people', agent:'agent',
  contract:'contract', dashboard:'dashboard', cube:'cube', table:'table', tile:'tile',
  text:'text', heading:'heading'
};
const TEXT_SW_SIZE = { 0.6:'s', 1.2:'m', 2.2:'l', 3.4:'xl' };
const TEXT_URI_NAMES = new Map();

/* An icon drawn on the canvas is an image, not a name. The bundled pack still
   knows which name produced it, so the uri is the way back to `icon:`. */
function textIconName(uri){
  if (!uri) return null;
  if (!TEXT_URI_NAMES.size && typeof LOCAL_ICONS !== 'undefined')
    LOCAL_ICONS.forEach(e => {
      const u = iconDataUri(e);
      if (u && !TEXT_URI_NAMES.has(u)) TEXT_URI_NAMES.set(u, e.n);
    });
  return TEXT_URI_NAMES.get(uri) || null;
}
const textValue = v => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim();
function textLabel(raw, used){
  const base = textValue(raw).replace(/<->|->|--/g, '→').replace(/:/g, '·')
    .slice(0, 80) || 'shape';
  let name = base, i = 2;
  while (used.has(textSlug(name) || base)) name = base + ' ' + i++;
  used.add(textSlug(name) || base);
  return name;
}
function textZoneOf(n, zones){
  let best = null;
  zones.forEach(z => {
    if (z === n) return;
    if (n.x < z.x || n.y < z.y || n.x + n.w > z.x + z.w || n.y + n.h > z.y + z.h) return;
    /* Two zones of the same box would each hold the other; only a strictly
       larger zone is a parent. */
    if (n.kind === 'zone' && z.w * z.h <= n.w * n.h) return;
    if (!best || z.w * z.h < best.w * best.h) best = z;
  });
  return best;
}
function docToText(doc){
  const src = doc || { nodes, links };
  const all = src.nodes || [];
  const zones = all.filter(n => n.kind === 'zone');
  const out = [];
  const used = new Set();
  const nameOf = new Map();

  const title = all.find(n => n.kind === 'heading' && /^doc-title(-\d+)?$/.test(n.id));
  const subtitle = all.find(n => n.kind === 'text' && /^doc-subtitle(-\d+)?$/.test(n.id));
  if (title && textValue(title.title)) out.push('title: ' + textValue(title.title));
  if (subtitle && textValue(subtitle.title)) out.push('subtitle: ' + textValue(subtitle.title));
  if (all.some(n => n.clean === true)) out.push('style: clean');

  const shapes = all.filter(n => TEXT_WORDS[n.kind] && n !== title && n !== subtitle);
  const dropped = all.length - shapes.length - (title ? 1 : 0) - (subtitle ? 1 : 0);

  /* `theme: data` is worth keeping only when the canvas is exactly what the
     theme paints: every role tone in place, and no colour on the kinds the
     theme leaves alone. One hand-picked colour means the colours are the
     news. Zones are painted per phase by design, so their colour — and an
     arrow wearing its source's hue — never breaks the theme. */
  const innerZoneOf = n => {
    let best = null;
    zones.forEach(z => {
      if (z === n || n.x < z.x || n.y < z.y ||
          n.x + n.w > z.x + z.w || n.y + n.h > z.y + z.h) return;
      if (!best || z.w * z.h < best.w * best.h) best = z;
    });
    return best;
  };
  const srcHue = id => {
    const n = all.find(x => x.id === id);
    if (!n) return null;
    if (n.color && TEXT_TONES[n.kind] !== n.color) return n.color;
    const z = innerZoneOf(n);
    if (z && z.color) return z.color;
    return n.color || null;
  };
  const themed = shapes.length > 0 &&
    shapes.every(n => n.kind === 'zone'
      ? true
      : TEXT_TONES[n.kind] ? n.color === TEXT_TONES[n.kind] : !n.color);
  if (themed) out.push('theme: data');

  shapes.forEach(n => {
    nameOf.set(n.id, textLabel(n.title || n.id, used));
  });
  const children = new Map();
  shapes.forEach(n => {
    const z = textZoneOf(n, zones);
    if (!children.has(z)) children.set(z, []);
    children.get(z).push(n);
  });

  const prop = (depth, key, value) =>
    out.push('  '.repeat(depth + 1) + key + ': ' + value);
  const emitShape = (n, depth) => {
    out.push('  '.repeat(depth) + TEXT_WORDS[n.kind] + ' ' + nameOf.get(n.id) + ':');
    const zone = n.kind === 'zone';
    if (n.color && !(themed && TEXT_TONES[n.kind] === n.color))
      prop(depth, 'color', n.color);
    if (n.fill) prop(depth, 'fill', n.fill);
    if (n.dash) prop(depth, 'dash', 'true');
    /* A zone takes its own short list of props; anything else it carries would
       come back as an unknown property on the next open. */
    if (zone){
      if (n.stacked) prop(depth, 'stacked', 'true');
      if (n.solid) prop(depth, 'solid', 'true');
      if (n.band) prop(depth, 'band', 'true');
      if (n.lane) prop(depth, 'lane', n.lane);
      if (n.stretch) prop(depth, 'stretch', 'true');
      if (n.dir && n.dir !== 'down') prop(depth, 'dir', n.dir);
    } else {
      if (textValue(n.sub)) prop(depth, 'sub', textValue(n.sub));
      const icon = textIconName(n.logo);
      if (icon) prop(depth, 'icon', icon);
      if (n.tint) prop(depth, 'tint', 'true');
      if (n.stacked) prop(depth, 'stacked', 'true');
      if (n.stroke && n.stroke !== 'solid') prop(depth, 'stroke', n.stroke);
      if (n.sharp) prop(depth, 'sharp', 'true');
      if (n.solid) prop(depth, 'solid', 'true');
      if (n.band) prop(depth, 'band', 'true');
      if (n.fillmode === 'solid') prop(depth, 'fillmode', 'solid');
      if (TEXT_SW_SIZE[n.sw]) prop(depth, 'size', TEXT_SW_SIZE[n.sw]);
      if (n.align) prop(depth, 'align', n.align);
      /* Loops belong to tiles; the parser says so, so nothing else may carry one. */
      if (n.kind === 'tile' && n.anim) prop(depth, 'anim', n.anim);
      if (n.kind === 'tile' && n.speed && n.speed !== 1)
        prop(depth, 'speed', String(n.speed));
      const [dw, dh] = SIZE[n.kind] || [0, 0];
      if (Math.abs(n.w - dw) > 1 || Math.abs(n.h - dh) > 1){
        prop(depth, 'w', String(Math.round(n.w)));
        prop(depth, 'h', String(Math.round(n.h)));
      }
    }
    (children.get(n) || []).forEach(c => emitShape(c, depth + 1));
  };
  (children.get(null) || []).forEach(n => emitShape(n, 0));

  const twoWay = new Set();
  (src.links || []).forEach(l => {
    const a = nameOf.get(l.from), b = nameOf.get(l.to);
    if (!a || !b) return;
    const back = l.to + '>' + l.from;
    /* An arrow already wears its source's hue; writing that colour out
       would pin it and bloat the file with news that is not news. */
    const ownColor = l.color === srcHue(l.from) ? null : l.color;
    const plain = !l.label && !l.proto && !l.host && !ownColor && !l.dash && !l.motion &&
      !(l.bends && l.bends.length);
    if (plain && twoWay.has(back)) return;
    const arrow = l.head === false ? '--' : (l.headStart ? '<->' : '->');
    if (l.headStart) twoWay.add(l.from + '>' + l.to);
    const label = textValue(l.label).replace(/<->|->|--/g, '→');
    out.push(a + ' ' + arrow + ' ' + b + ':' + (label ? ' ' + label : ''));
    if (l.proto) out.push('  proto: ' + textValue(l.proto));
    if (l.host) out.push('  host: ' + textValue(l.host));
    if (ownColor) out.push('  color: ' + ownColor);
    if (l.dash) out.push('  dash: true');
    if (l.motion && l.motion !== 'off') out.push('  motion: ' + l.motion);
    (l.bends || []).forEach(b =>
      out.push('  bend: ' + Math.round(b.x) + ' ' + Math.round(b.y)));
  });

  return { text: out.length ? out.join('\n') + '\n' : '', dropped };
}

const textInput = document.createElement('input');
textInput.type = 'file';
textInput.accept = '.yoruma,.yaml,.yml,.txt,.text,text/plain';
textInput.style.display = 'none';
document.body.appendChild(textInput);
function openTextFile(){ textInput.click(); }
textInput.addEventListener('change', async () => {
  const file = textInput.files[0];
  textInput.value = '';
  if (!file) return;
  if (file.size > DOC_MAX_CHARS){ toast('that file is too large to open', 4200); return; }
  let text;
  try { text = await file.text(); }
  catch (e){ toast('open failed: could not read file'); return; }
  openTextDoc(text, file.name);
});
async function openTextDoc(text, name, quiet){
  let model;
  try { model = parseText(text); }
  catch (e){ toast('open failed: ' + e.message, 6000); return; }
  let doc;
  try { doc = buildTextDoc(model); }
  catch (e){ toast('open failed: ' + e.message, 6000); return; }
  if (!importText(JSON.stringify(doc), name, 'text', quiet, true)) return;
  const wanted = model.shapes.filter(s => s.props.brand);
  for (const s of wanted){
    const n = byId(s.id);
    if (n) await fetchLogoByName(s.props.brand, n);
  }
  for (const s of model.shapes.filter(x => x.props.icon)){
    const n = byId(s.id);
    if (!n) continue;
    const local = iconByName(s.props.icon);
    if (local){
      n.logo = iconDataUri(local);
      n.mono = true;
    } else {
      await fetchLogoByName(s.props.icon, n);
    }
  }
  render();
}
