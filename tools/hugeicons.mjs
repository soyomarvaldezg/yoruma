// Dev-only: build the curated Hugeicons role pack (js/84-hugeicons.js) from
// the free Stroke Rounded set (MIT, @hugeicons/core-free-icons 4.5.2).
// The source is pinned to the commit that published 4.5.2 so regenerating the
// file is deterministic; see js/Hugeicons-LICENSE.md for the MIT notice.
// Re-run with `node tools/hugeicons.mjs` after editing the list below.
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const COMMIT = '0d51a10541986050996f6b42daa896e371356b59';
const RAW = `https://raw.githubusercontent.com/hugeicons/hugeicons/${COMMIT}/icons/`;

// [Iconify slug, display name, search tags]
const WANTED = [
  ['blueprint', 'Blueprint', 'blueprint,architecture,diagram,design,reference,layout,plan'],
  ['drafting-compass', 'Drafting compass', 'drafting,compass,design,architecture,diagram,drawing,blueprint'],
  ['layers-01', 'Layers', 'layers,stack,tiers,architecture,planes,zones,abstraction'],
  ['component', 'Component', 'component,module,service,unit,package,building block,software'],
  ['flowchart-01', 'Flowchart', 'flowchart,flow,diagram,process,workflow,decision,pipeline,architecture'],
  ['chart-network', 'Dependency graph', 'graph,network,dependencies,lineage,topology,relationships,architecture'],
  ['chart-relationship', 'Data relationships', 'relationships,model,data model,erd,entities,join,links,schema'],
  ['hierarchy', 'Hierarchy', 'hierarchy,tree,org,domain,structure,taxonomy,parent child'],
  ['structure-01', 'Schema', 'schema,structure,data model,definition,contract,types,fields'],
  ['database-sync', 'Data sync', 'sync,synchronize,cdc,replication,mirror,reconcile,incremental,data transfer'],
  ['database-backup', 'Backup', 'backup,snapshot,restore,recovery,dr,disaster recovery,database'],
  ['archive-01', 'Archive', 'archive,retention,cold storage,history,storage,compliance'],
  ['database-search', 'Data search', 'search,query,lookup,data access,fetch,select,discovery'],
  ['audit-01', 'Audit', 'audit,compliance,trail,logs,governance,review,accountability'],
  ['security-lock', 'Access control', 'access control,authorization,security,permission,lock,rbac,acl'],
  ['router', 'Router', 'router,routing,network,gateway,switch,edge,proxy'],
  ['cloud-server', 'Cloud server', 'cloud server,cloud,host,vm,compute,instance,iaas'],
  ['cpu', 'CPU', 'cpu,compute,processor,core,server,hardware'],
  ['gpu', 'GPU', 'gpu,accelerator,compute,ai,ml,cuda,hardware'],
  ['server-stack-01', 'Server stack', 'server stack,rack,cluster,nodes,servers,datacenter,infrastructure'],
  ['git-branch', 'Git branch', 'git,branch,version control,source control,vcs,repo,code'],
  ['webhook', 'Webhook', 'webhook,event,callback,http,integration,api,notification'],
  ['monitor', 'Monitor', 'monitor,display,screen,workstation,desktop,client,endpoint'],
  ['key-01', 'Key', 'key,secret,credential,token,encryption,security,access'],
  ['tags', 'Metadata tags', 'tags,metadata,classification,labels,annotations,catalog,markers'],
  ['time-schedule', 'Scheduler', 'scheduler,schedule,cron,time,timer,batch window,orchestration'],
  ['cloud-download', 'Cloud ingest', 'cloud download,ingest,cloud ingest,pull,landing,source,download,import'],
  ['cloud-upload', 'Cloud egress', 'cloud upload,egress,cloud egress,push,publish,deliver,upload,export'],
  ['database-import', 'Data import', 'import,ingest,load,bulk load,load data,data import,ingestion'],
  ['database-export', 'Data export', 'export,egress,unload,extract,data export,publish'],
  ['database-lightning', 'Query acceleration', 'fast query,query acceleration,low latency,speed,performance,lightning,cache hit'],
  ['validation-approval', 'Validation gate', 'validation,approval,quality gate,validate,check,data quality,gate'],
  ['user-shield-01', 'Data steward', 'steward,data steward,owner,data owner,privileged access,security,governance,shield'],
  ['encrypt', 'Encryption', 'encrypt,encryption,cipher,at rest,in transit,kms,security,privacy'],
  ['two-factor-access', 'Two-factor auth', 'mfa,2fa,two factor,two-factor,authentication,security,login'],
  ['csv-01', 'CSV file', 'csv,comma separated,dataset,file,spreadsheet,export,table'],
  ['file-spreadsheet', 'Spreadsheet', 'spreadsheet,sheet,excel,xlsx,csv,dataset,table'],
  ['calendar-sync', 'Recurring sync', 'schedule,recurring,calendar,cron,sync,periodic,batch window,refresh'],
  ['git-merge', 'Git merge', 'git,merge,branch,integration,version control,vcs'],
  ['git-pull-request', 'Git pull request', 'git,pull request,pr,review,merge request,code review,vcs'],
  ['code-xml', 'Code markup', 'code,markup,xml,html,source,syntax'],
  ['shield-check', 'Security check', 'security check,compliance,verify,audit,protected,security,governance'],
  ['cloud-cog', 'Cloud config', 'cloud config,cloud settings,managed cloud,configuration,cog,setup'],
  ['cloud-sync', 'Cloud sync', 'cloud sync,sync,replicate,mirror,cloud,refresh'],
  ['cloud-alert', 'Cloud alert', 'cloud alert,incident,warning,monitoring,alert,outage'],
  ['ethernet-port', 'Ethernet port', 'ethernet,port,lan,rj45,cable,network,physical'],
  ['wireless', 'Wireless', 'wireless,wifi,radio,network,mobile,signal'],
  ['antenna', 'Antenna', 'antenna,signal,radio,tower,broadcast,network,edge'],
  ['hard-drive', 'Hard drive', 'hard drive,disk,hdd,storage,volume,block storage,disk drive'],
  ['ram-memory', 'Memory', 'memory,ram,dram,server,hardware,capacity'],
  ['microchip', 'Microchip', 'microchip,chip,processor,hardware,cpu,integrated circuit'],
  ['layers-02', 'Stacked layers', 'layers,stack,stacked,tiers,architecture,planes,abstraction'],
  ['blocks', 'Blocks', 'blocks,components,building blocks,modules,architecture,layout'],
  ['flow', 'Flow', 'flow,process,data flow,stream,path,direction,diagram'],
  ['flow-connection', 'Connected flow', 'flow connection,connected flow,flow,integration,link,connector,stream'],
  ['merge', 'Merge', 'merge,combine,join,union,integration,consolidate'],
  ['split', 'Split', 'split,separate,branch,divide,partition,fork,shuffle'],
  ['diff', 'Diff', 'diff,compare,change,delta,version,changes'],
  ['timeline', 'Timeline', 'timeline,steps,sequence,chronology,roadmap,milestones']
];

const esc = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const SHAPE = /<(path|circle|rect|ellipse|polygon|polyline|line)\b([^>]*?)\/?>/gi;
const PRESENTATION = new Set([
  'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'
]);

/** Convert one Hugeicons stroke SVG body into a currentColor glyph. */
const innerOf = svg => {
  const m = /<svg[^>]*>([\s\S]*)<\/svg>\s*$/i.exec(String(svg).trim());
  if (!m) throw new Error('no svg body');
  return m[1].replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(SHAPE, (_whole, tag, raw) => {
      const attrs = {};
      for (const a of raw.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) attrs[a[1]] = a[2];
      const hasFill = !!attrs.fill && attrs.fill !== 'none';
      const hasStroke = !!attrs.stroke || !hasFill;
      const kept = {};
      for (const [key, value] of Object.entries(attrs)){
        if (!PRESENTATION.has(key)) kept[key] = value;
      }
      kept.fill = hasFill ? 'currentColor' : 'none';
      if (hasStroke){
        kept.stroke = 'currentColor';
        kept['stroke-width'] = '1.5';
        kept['stroke-linecap'] = 'round';
        kept['stroke-linejoin'] = 'round';
      }
      const text = Object.entries(kept).map(([key, value]) => `${key}="${value}"`).join(' ');
      return `<${tag} ${text}/>`;
    })
    .replace(/\s+/g, ' ').trim();
};

const entries = [], missing = [];
for (const [slug, name, tags] of WANTED){
  let svg;
  try { svg = await (await fetch(RAW + slug + '.svg')).text(); }
  catch (e){ missing.push(slug); continue; }
  if (!String(svg).trim().startsWith('<svg')){ missing.push(slug); continue; }
  entries.push({ n:name, t:tags, d:innerOf(svg) });
}

const out = `/* ---------- Hugeicons role pack ---------- */
/* Curated Stroke Rounded glyphs from Hugeicons' free MIT set
   (@hugeicons/core-free-icons 4.5.2), generated by \`node tools/hugeicons.mjs\`.
   Edit the list in the tool and regenerate; do not hand-edit this file.
   See js/Hugeicons-LICENSE.md. Every glyph paints in the card's outline colour. */
const HUGEICONS = [
${entries.map(e => `  { n:'${esc(e.n)}', t:'${esc(e.t)}', d:'${esc(e.d)}' }`).join(',\n')}
];
`;
writeFileSync(path.join(root, 'js/84-hugeicons.js'), out);
console.log('wrote js/84-hugeicons.js:', entries.length, 'icons,',
  (out.length / 1024).toFixed(0) + ' KB');
if (missing.length) console.log('MISSING (not in Hugeicons):', missing.join(', '));
