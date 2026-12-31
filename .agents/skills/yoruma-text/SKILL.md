---
user-invocable: true
name: yoruma-text
description: >
  Write or edit yoruma diagrams in its plain-text format (YAML-shaped,
  no coordinates). Use when producing a data or architecture diagram as
  text for yoruma, when asked for a ".yaml diagram", a "yoruma diagram",
  or when converting an architecture description into shapes, zones and
  arrows that yoruma can lay out. Aimed at ~400 tokens per diagram.
---

# yoruma text format

yoruma (github.com/soyomarvaldezg/yoruma) takes a small declarative text file and lays it
out itself: you write names, kinds and connections, the packer does positions. Do not emit
coordinates, JSON, or a schema — the whole point is that the file stays short.

## Shape of a file

```yaml
title: Local mock-data pipeline
subtitle: three sources, one grain, one dashboard
dir: right
theme: data
style: clean

zone Raw:
  color: "#099268"
  fill: "#099268"
  card Landing:
    icon: object storage
    sub: unmodified
  card Arrival checks:
    icon: data quality
    sub: findings counted

zone Standardized:
  dir: right
  card Cleanse:
    icon: etl service
    sub: dedup, null rule
  card SQLite load:
    icon: sqlite
    sub: orders.db
  card DuckDB COPY:
    icon: duckdb
    sub: parquet

db DuckDB:
  icon: duckdb
  sub: customer_summary

zone Operate:
  lane: bottom
  color: "#AE3EC9"
  fill: "#AE3EC9"
  card Monitoring:
    icon: monitoring
    sub: nightly checks

Landing -> Arrival checks:
Arrival checks -> Cleanse: pass
Cleanse -> SQLite load:
Cleanse -> DuckDB COPY:
SQLite load -> DuckDB:
DuckDB COPY -> DuckDB:
```

## Rules that matter

- **Indentation is nesting**, two spaces per level. Tabs are rejected.
- **Kinds** are palette words: `card`, `box`, `ellipse`, `zone`, `db`/`database`/`store`,
  `queue`, `cloud`, `file`, `api`, `shield`, `people`, `agent`, `contract`, `dashboard`,
  `cube`, `table`, `tile`, `text`, `heading`.
- **A tile** (`tile Status`) is a filled square in one hue with a white glyph and no
  outline: the explicit `color:` wins, otherwise the glyph hashes to a stable hue.
  It suits outcomes: `tile OK`, `tile Failed`, and the state glyphs
  `success`, `error`, `warning`, `info`, `question`, `blocked`, `retry`, `bug`, `alert`,
  plus the pipeline states `down`, `saturated` and `stale`.
  `tint: true` washes the tile pale and paints the glyph in the outline colour.
  `anim:` makes the tile loop instead of showing a glyph, and it wins over `icon:`
  and `brand:`. Match the loop to what is running: `loading` one call in flight,
  `progress` a backfill or an ingest, `typing` an agent or LLM, `uploading` a push
  or export, `stream` events flowing, `sync` replication or CDC, `waiting` queued or
  paused, `retry` backing off after a failure, `poll` a scheduled check, `heartbeat`
  uptime, `throttle` running but rate-limited or at capacity. A loop tile hashes its
  hue from its name, so write `color:` when the hue carries meaning and `tint: true`
  when it should stay quiet; two loops per diagram are plenty, they are the loudest
  thing on the canvas. A word can be both a state and a loop (`retry`): `icon:` draws
  it once, `anim:` makes it run.
  `speed: 0.5` makes that loop twice as slow and `speed: 2` twice as fast (0.25 to 4,
  default 1, and only with `anim:`); reach for it only when the same glyph needs two
  tempos in one picture, not to fine-tune a loop.
- **Names must be unique** and cannot contain `:`. Arrows refer to names, not ids.
- **Arrows live at the top level**: `A -> B: note`, chains `A -> B -> C`, `--` for no
  arrowhead, `<->` for both ends. Only the last segment of a chain takes a label.
- **Props are `key: value`**, indented under the shape they belong to:
  `sub:`, `icon:` (bundled glyph, see below), `brand:` (svgl colour logo name), `tint:`,
  `stroke:` (`solid`, `dashed`, `dotted`), `size:` (`s`, `m`, `l`, `xl` — stroke width),
  `sharp:` (square corners), `fillmode:` (`soft` wash or `solid`), `band:`, `solid:`, `dash:`
  (dashed outline), `stacked:` (two cards behind a shape or zone), `color:` and `fill:` (`#RRGGBB`), `align:`, `anim:` and `speed:`
  (tiles only),
  `x:`/`y:`/`w:`/`h:` (absolute pinning — avoid it unless asked), and `dir:` on zones.
  Zones take `dir:`, `color:`, `fill:`, `band:`, `solid:`, `dash:`, `stacked:`, `lane:` and `stretch:`; `fill:` on a
  zone paints it as a pale wash, which is how subnet/VPC lanes get their tint. `lane: bottom`
  (or `top`) lifts the zone out of the flow and hangs it under (or over) every rank. Lanes
  hug their cards by default and compact lanes sit side by side, centered under the spine;
  add `stretch: true` only when a cross-cutting plane must span the full width and spread its
  unlinked row edge to edge (a lone child is centred). `dir: right` stacks a compact lane's
  cards in a column; arrows between a plane's own children rank them into rows and stop the
  stretch. The widest plane row sets the canvas width, so keep those rows to a few short cards.
- **Every clean card takes an `icon:` or `brand:`.** A card with no icon falls back to the
  plain box glyph (a rounded rectangle), which reads as a missing icon. Names are role words
  from the bundled set (`db PostgreSQL` -> `icon: postgres`, `db DuckDB` -> `icon: duckdb`,
  `db SQLite` -> `icon: sqlite`, object storage -> `icon: object storage`, parquet/CSV ->
  `icon: table format` / `icon: csv`, container/Podman -> `icon: container` (also `icon: podman`),
  a file -> `icon: file`, a browser -> `icon: browser`, quality checks -> `icon: data quality`,
  quarantine/rejected -> `icon: blocked`, generic HTTP API -> `icon: api`, dashboard ->
  `icon: dashboard`). Data, software and infrastructure roles have bundled glyphs too:
  `icon: unstructured data`, `icon: file transfer`, `icon: data contract`, `icon: policy`,
  `icon: privacy`, `icon: search index`, `icon: cache`, `icon: service`, `icon: source code`,
  `icon: package`, `icon: terminal`, `icon: ci/cd`, `icon: test`, `icon: mobile app`,
  `icon: server`, `icon: block storage`, `icon: firewall`, `icon: logs`, `icon: cost`.
  The architecture and platform roles add `blueprint`, `layers`, `component`,
  `flowchart`, `schema`, `data relationships`, `data sync`, `backup`, `archive`,
  `validation gate`, `audit`, `data steward`, `access control`, `encryption`,
  `two-factor auth`, `cloud ingest`, `cloud egress`, `cloud server`, `router`,
  `cpu`, `gpu`, `server stack`, `memory`, `hard drive`, `git branch`,
  `git pull request`, `webhook`, `scheduler`, `timeline`, `csv file` and
  `spreadsheet` (`csv` stays `table format`; use `csv file` for a file).
  No Podman brand glyph ships: use `icon: container` for the runtime and
  put the runtime and container/image name in `sub:` (for example `sub: Podman · cont.
  rappi-postgres`), keeping the product glyph on a product card (`icon: postgres`).
  Icons draw on cards, stores, files and the glyph shapes (`api`, `dashboard`, `people`).
- **Casing follows the reader, not the parser.** Capitalize human labels and zone names
  (`Fuentes`, `Ingesta`, `Calidad de datos`, `Tú (navegador)`) and keep official product caps
  (`PostgreSQL`, `DuckDB`, `RustFS`, `Evidence`, `dbt-core`, `Open-Meteo API`). Keep filenames,
  paths and commands in their exact own casing (`merchants.csv`, `orders.db`, `task run`);
  never lowercase proper names just to match an `icon:` role name.
- **Document props** at the top: `title:`, `subtitle:`, `dir: right|down`, `theme: data`
  (role tones by kind: stores green, queues orange, files blue, services and dashboards
  indigo, agents purple, people/clouds/shields gray; explicit `color:` still wins).
  Write `theme: data` on every data or architecture diagram unless asked otherwise.
  `style: clean` is the recommended look for architecture, component, capability-map and
  infrastructure diagrams: icon-first white cards, `sub:` behind a note marker with a
  hover/selection popup, arrows wordless until hovered or selected — label, `proto:`/`host:`
  live in the same hover/selection note beside a note marker — neutral arrows unless coloured
  explicitly, quiet zones with solid borders and a small mixed-case title, and a compact header. Keep the classic default only
  for editorial data-journey maps or when asked explicitly. On the canvas, the `CLASSIC / CLEAN`
  top-bar toggle applies the same look to a hand-drawn page and new native shapes inherit it.
- **Arrows take props** too, indented under the arrow line, applied to every arrow on that
  line: `color:`, `dash: true|false`, `motion: off|dots|dashes|both|live`,
  `proto:` and `host:` (shown after the label, separated by `·`; with `style: clean` the
  whole arrow text appears in the hover/selection note beside a note marker),
  and repeated `bend: x y` lines, one per corner, in order along the arrow
  (at most 8).
- **`dir` is the flow axis; children with no arrows between them line up across it.**
  A zone's default `dir: down` puts its unlinked cards in a **row**; `dir: right` stacks
  them in a **column**. So a stage zone that should read as a vertical column of
  capabilities is written `dir: right` — without it, six stages side by side become a
  ribbon thousands of pixels wide. Inside a zone with arrows, `dir: down` ranks
  top-to-bottom and `dir: right` left-to-right.
- **Overlapping boxes are a layout problem, not a text one.** Zones nest by containment, so
  express "VPC spans the AZs" by nesting the AZs inside the VPC (or vice versa) rather than by
  stacking two frames on top of each other; `x:`/`y:` pins only exist as an escape hatch.
- End every shape and arrow line with `:`; the file then stays valid YAML.

## Visual conventions

Before styling a data-architecture or capability-map diagram, read `references/architecture-and-states.md` (stage zones and colours, the compact bottom lanes, the role/loop/state table, and state colouring for current-state vs target maps).

### Curated clean palette

Use these hexes — they are the style-bar swatches and the clean-style palette — instead of
inventing new ones:

`#2D3141` ink · `#343A40` charcoal · `#657486` slate · `#9FA8B2` mist ·
`#4DABF7` sky · `#4263EB` indigo · `#AE3EC9` violet · `#E599F7` orchid ·
`#D6336C` magenta · `#E03131` red · `#FF8787` coral · `#F76707` orange ·
`#F6B26B` amber · `#74B816` lime · `#099268` green · `#0C8599` teal

Phase zones use slate, sky, green, lime, orange; bottom bands use indigo and charcoal.
On clean zones a `fill:` is a pale wash, and `fillmode: solid` paints the exact swatch;
keep fills as washes unless the colour is the message.

## Motion and dash conventions (use these by default)

Arrows are plain lines unless the flow means something; pick the style from what the arrow
represents:

- **plain line (no props)** — a static dependency: "this calls that". The default for most
  arrows; never style arrows just for decoration.
- **`dash: true`** — weak or transitional coupling: batch loads, nightly syncs, replication,
  planned or retiring paths. Also use gray (`color: "#657486"`) so it reads as background.
- **`motion: dots`** — discrete messages or events travelling: one unit at a time
  (orders, requests, messages on a queue).
- **`motion: dashes`** — a continuous stream flowing: pipelines, replication, log shipping.
- **`motion: both`** — a heavy continuous flow that also carries discrete payloads; rare.
- **`motion: live`** — the hero flow. The animated comet draws the eye, so use it on one or
  two arrows at most: the real-time path of the diagram (a stream feeding a processor, the
  request path being discussed). Never put live on more than one arrow per zone.

Colour conventions on arrows: in the classic look an arrow wears its source's hue — the
shape's own `color:`, else the phase zone it sits in, and with `theme: data`
also the role tone. With `style: clean` arrows are neutral by default. Either way, leave
arrows uncoloured and use explicit `color:` only to override that for meaning: slate gray
(`#657486`) for deprecated/retiring paths, red (`#E03131`) for alerts or failure paths.

`theme: data` already colours shapes by role, so prefer the theme over hand-picking shape
colours, and add `color:` only where it carries meaning.

## Icons: `icon:` vs `brand:`

Read `references/icons.md` for bundled glyph vs colour logo, vendor-service role aliases, and the built-in brand glyph list.

## How the layout behaves (so you can predict it)

Ranks come from the arrows: a shape sits one rank after everything pointing at it. Within a
rank the packer orders by neighbouring shapes and slides each one to the average centre of
its neighbours, so arrows come out short and straight. Zones hug their children and their
title, and a rank of zones advances with a tight 48px lane gap. The result is deterministic:
the same file always lays out the same way, and `x:`/`y:` pins survive.

## Handing the diagram over

Yoruma is a static page: whoever wants the picture opens `index.html` from a clone of the repo
(or the published site) and loads the file there. Nothing is uploaded, and the yaml file is the
only deliverable: never hand over a picture, a screenshot or an exported PNG/SVG.
The repo also ships `tools/yoruma.mjs`, which runs a file through the same parser and packer
the page uses (`check`, `icons`; it needs `task deps` once).

- Write the yaml to a file yourself; never hand back a block and wait for the user to save it.
  Pick a name that says what the diagram is (`arquitectura-recomendada.yaml`, or the next
  `docs/example-*.yaml` when it belongs with the shipped examples), put it in the repo, and
  report the path.
- A fenced block is a preview of what you wrote, never the only copy.
- On an edit, rewrite that same file rather than printing a new one, so the path they already
  have open stays valid.
- Tell them: paste the text straight into the page, **FILE ▾ → Open text…**, or drop the
  saved file on the canvas.
- Close the loop in plain language: they say what should change, you answer with the updated
  file. Say what to look at ("the queue should now be orange, between Capture and Processing")
  so a mistake is visible at a glance.

Stay near the 400-token target: the file is meant to be read and edited by a human in a text
editor as much as by a model.

Load it once before saying it works: `node tools/yoruma.mjs check FILE` prints `line N: ...`
for the first thing the page cannot read, `0 failed` when every file opens, and the canvas
size — a `very wide` warning means a zone's cards packed into a row instead of a column. Without the
tools, open `index.html` and call `openTextDoc(src, 'name.yaml', true)`, the same path
FILE ▾ → Open text takes; that step also resolves `icon:` and `brand:`, which
`buildTextDoc(parseText(src))` alone does not. `check` is the last step — no picture is part of
the handoff. `docs/example-loops.yaml` is the reference for icon cards, loops and `speed:`.

## Keep it small

Target roughly 400 tokens per diagram. Do not add a schema, a parser wrapper or a templating
layer; the repo's own validator is `tools/yoruma.mjs` when it is installed.
Notes on arrows (`A -> B: read`) and short `sub:` lines carry most of the
meaning; avoid prose inside shapes.
