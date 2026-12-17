---
user-invocable: true
disable-model-invocation: true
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

zone Raw:
  color: "#099268"
  fill: "#099268"
  card Landing:
    sub: unmodified
  card Arrival checks:
    sub: findings counted

zone Standardized:
  dir: right
  card Cleanse:
    sub: dedup, null rule
  card sqlite3 load:
    sub: orders.db
  card duckdb COPY:
    sub: parquet

db DuckDB:
  sub: customer_summary

zone Operate:
  lane: bottom
  color: "#6741D9"
  fill: "#6741D9"
  card Monitoring:
    sub: nightly checks

Landing -> Arrival checks:
Arrival checks -> Cleanse: pass
Cleanse -> sqlite3 load:
Cleanse -> duckdb COPY:
sqlite3 load -> DuckDB:
duckdb COPY -> DuckDB:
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
  (dashed outline), `color:` and `fill:` (`#RRGGBB`), `align:`, `anim:` and `speed:`
  (tiles only),
  `x:`/`y:`/`w:`/`h:` (absolute pinning — avoid it unless asked), and `dir:` on zones.
  Zones take `dir:`, `color:`, `fill:`, `band:`, `solid:`, `dash:` and `lane:`; `fill:` on a
  zone paints it as a pale wash, which is how subnet/VPC lanes get their tint. `lane: bottom`
  (or `top`) lifts the zone out of the flow: it stretches to the spine's width and hangs under
  (or over) every rank — that is how a cross-cutting plane reads as a full-width band.
  List a plane's capabilities as a plain, unlinked list with **no `dir:`**: they pack as one rank,
  and the stretch spreads that row from edge to edge (a lone child is centred). `dir: right`
  turns the row into a column jammed against the left edge and the band stops stretching, and
  arrows between a plane's own children rank them into several rows and break it the same way.
  The widest plane row sets the canvas width, so keep those rows to a few short cards.
- **Document props** at the top: `title:`, `subtitle:`, `dir: right|down`, `theme: data`
  (role tones by kind: stores green, queues orange, files blue, services and dashboards
  indigo, agents purple, people/clouds/shields gray; explicit `color:` still wins).
  Write `theme: data` on every data or architecture diagram unless asked otherwise.
- **Arrows take props** too, indented under the arrow line, applied to every arrow on that
  line: `color:`, `dash: true|false`, `motion: off|dots|dashes|both|live`,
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

## Reading like a data architect

Name the zones after lifecycle stages and let the arrows run left to right:
**Sources → Ingest → Transform → Serve → Consume**. Put governance and metadata, and
platform and control, in two `lane: bottom` bands, so they span the foot of the diagram
instead of landing as a rank beside the sources. ML and retrieval are not bands: they read
the same zones and then go their own way, so they get a diagram of their own beside the flow.

**Colour the phases.** With `theme: data` the shapes already carry their role tone; give
each stage zone the phase `color:` below and a `fill:` of the same hue, so the lifecycle
reads at a glance. These follow the enterprise data architecture reference
(enterprise-data-architecture-reference): one hue per stage, one per band.

| Stage | Zone `color:` |
|---|---|
| Sources | `#657486` gray |
| Integration / ingestion | `#4DABF7` blue |
| Enterprise platform — storage and processing | `#099268` green |
| Serving / delivery | `#74B816` lime |
| Consumption | `#F76707` orange |

Storage and processing share the green: two stages to learn, one column on the map.

The cross-cutting concerns are **two bands**, `lane: bottom` zones drawn in this order — the
first hangs directly under the flow, the second below it:

| Band | Zone `color:` |
|---|---|
| Governance & metadata | `#4263EB` indigo |
| Platform & control | `#343A40` charcoal |

Governance & metadata carries the catalog, lineage, quality, privacy, contracts, retention
and audit that make data trustworthy. Platform & control carries access, identity,
orchestration, CI/CD, infrastructure as code, observability, security and cost — how the
platform is run. Follow the reference's own split: identity belongs with the platform band,
contracts with the governance one, and a capability name beats a product name.

| Stage | Role (`icon:`) | Loop (`anim:`) | State (`icon:` on a tile) |
|---|---|---|---|
| Sources | `object storage`, `file`, `queue` | `loading` | `success`, `error` |
| Ingest | `pipeline`, `etl service`, `replication` | `uploading`, `sync` | `error`, `warning` |
| Backfill | `pipeline` | `progress` at `speed: 0.5` | `warning` |
| Transform | `etl service`, `stream processor` | `progress`, `typing` | `retry`, `error` |
| Serve | `data warehouse`, `dashboard`, `api` | `poll` | `success`, `stale` |
| Operate | `workflow`, `monitoring` | `heartbeat`, `poll`, `throttle` | `down`, `saturated` |

- A loop tile says what is running now; a state tile says how it ended. Never imply both.
- `throttle` is "working but limited"; `saturated` is the outcome. `down` means nothing
  runs, so it never gets a loop.
- Two loops per diagram at most. Everything else is a card or a state.

## Capability maps: colouring what exists today

Colour a card by how much of that capability exists **only on a picture of the current state**
(brownfield: "what this pipeline uses today"). On a target picture — recommended, to-be,
greenfield — do not colour by capability: nothing exists yet, so every card would read "missing"
and the map looks like a failure instead of a plan. Keep the phase colours there, and when the
gap is what the reader needs, write the current-state and the target file over the same skeleton
so the two are compared side by side.

| State (EN / ES) | Props | Reads as |
|---|---|---|
| Available / Disponible | `tint: true` + `color: "#2F9E44"` | exists and is in use |
| Partial / Parcial | `tint: true` + `color: "#F59F00"` | exists, covers part of it |
| Not available / No disponible | `dash: true` + `color: "#ADB5BD"` | missing (white card, dashed gray) |
| Not applicable / No aplica | `tint: true` + `color: "#CED4DA"` | out of scope for this domain |

- One language per diagram: labels in English or in Spanish, never both in one picture. The props
  do not change with the language.
- Put the reason in `sub:` (`sub: solo lotes diarios`, `sub: sin adopción`), never in the state
  name. A qualifier such as "not available (big gap)" repeats what the colour already says.
- No legend band: give the key once in `subtitle:` (`verde disponible · ámbar parcial · gris no
  disponible`) and spend the canvas on capabilities, not on a full-width band that explains three
  colours.
- "Unused" is adoption, not availability: a capability that exists and nobody uses is Available
  with `sub: sin adopción`. It does not earn a colour of its own.
- **Layers are neutral; all colour belongs to the state, and only on cards.** Give every stage
  and band zone the same gray outline (`color: "#657486"`, no `fill:`), so a layer reads from its
  name and its order (`1 · Sources`, `2 · Integration`) and never from a hue. No colour is then
  shared between the two meanings and nothing competes with a state. Red `#E03131` replaces the
  missing-state gray when the absence should alarm the room, in place of it, not beside it.
- `docs/example-capabilities.yaml` is the example to copy: one flow mapped over a published
  reference architecture, stage zones with `dir: right` so their cards stack in a column, two
  cross-cutting bands in unlinked rows, one state per card with the reason in `sub:`, and the
  state key in the subtitle. Wire the stages, not the cards inside a stage — an arrow between
  two cards turns that stage into a flow and widens the column. Keep zone names short, since a
  zone is at least as wide as its title, and aim for a poster around 1700–2200 × 1200–1400;
  `check` prints the canvas size and warns past 3000 px wide at over 3:1.
- **A reference architecture is a superset: never redraw its poster.** When the source is a
  published reference (a vendor-neutral inventory with tens of boxes), pick **one flow** through
  it and map only the capabilities that flow touches — 30 cards or so. Keep the source's own
  stage and capability names verbatim, mark the boxes the source says the flow does not use as
  Not applicable, and name the flow in the `title:` so nobody reads the map as the whole
  architecture. The `subtitle:` stays free for the state key.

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

Colour conventions on arrows: an arrow already wears its source's hue — the
shape's own `color:`, else the phase zone it sits in, and with `theme: data`
also the role tone — so leave arrows uncoloured and use explicit `color:` only
to override that for meaning: gray (`#657486`) for deprecated/retiring paths,
red (`#E03131`) for alerts or failure paths.

`theme: data` already colours shapes by role, so prefer the theme over hand-picking shape
colours, and add `color:` only where it carries meaning.

## Icons: `icon:` vs `brand:`

- `icon:` paints a **bundled monochrome glyph** in the shape's outline colour. It works offline,
  costs nothing in the document, and matches the diagram's palette. Prefer it. A name the pack
  does not know is fetched as a colour logo instead, which needs the network: write
  `icon: etl service` (a role), not `icon: dbt`.
- `brand:` fetches the **colour logo** at import (svgl / gilbarbara / simple-icons) and stores it
  inline. Use it only when the brand itself is the point (a vendor deck), and expect a network.
- Vendor service names are aliases on role glyphs, so write what the box *is*:
  `blob storage`/`cloud storage` → Object storage (but `s3` is the MinIO brand glyph);
  `redshift`/`synapse`/`oracle atp` →
  Data warehouse; `data factory`/`glue`/`data fusion` → ETL service; `eventbridge`/`event grid`/
  `pubsub`/`event hubs` → Event bus; `sqs`/`service bus` → Message queue; `kinesis`/`dataflow`/
  `stream analytics` → Stream processor; `sagemaker`/`vertex ai`/`azure ml` → ML platform;
  `bedrock`/`gpt`/`gemini` → Generative AI; `purview`/`dataplex`/`glue catalog` → Data catalog;
  `iceberg`/`hudi` → Table format (but `delta lake` is the Databricks glyph);
  `golden gate`/`dms`/`cdc` → Replication;
  also `data lake`, `managed database`, `nosql store`, `compute cluster`, `serverless`,
  `function`, `workflow`, `pipeline`, `notebook`, `feature store`, `model registry`,
  `model serving`, `bi workspace`, `monitoring`, `api gateway`, `edge delivery`, `network`,
  `load balancer`, `key vault`, `identity`, `lineage`, `catalog`, `etl service`.
- Real brands with a bundled glyph: Kafka, Spark, Airflow, Flink, Hadoop, Hive, Pulsar, Cassandra,
  Kafka-adjacent (RabbitMQ, NATS), Postgres, MySQL, MariaDB, MongoDB, Redis, Elasticsearch,
  ClickHouse, DuckDB, SQLite, Trino, Snowflake, Databricks (`delta lake`/`unity catalog` too),
  Looker, Metabase, Superset, Grafana, Prometheus, Datadog, Splunk, Docker, Kubernetes, Terraform,
  Ansible, Git/GitHub/GitLab, Airbyte, Jupyter, Streamlit, FastAPI, Python, R, Scala, Go, Rust,
  TypeScript, Node, Pandas, NumPy, scikit-learn, PyTorch, TensorFlow, MLflow, Hugging Face,
  NVIDIA, Cloudflare, Google Cloud/BigQuery/Sheets, Vault, Consul, Istio, etcd, InfluxDB, ScyllaDB,
  Druid, Presto, Timescale, Supabase, PlanetScale, Cockroach, MinIO, NiFi, Prefect, Temporal, Argo,
  Tekton, Jenkins, GitHub Actions, WireGuard/OpenVPN/Tailscale, NGINX/HAProxy/Envoy, Jaeger, Sentry,
  PagerDuty, Jira, Confluence, Qlik, MicroStrategy, Talend, Matillion, Netdata,
  Fluent Bit, Kibana, Logstash, Sumo Logic, New Relic.
- No free artwork exists for Azure service tiles, Oracle, Snowplow, Fivetran, dbt Cloud, DataHub,
  Collibra, Dagster, Kestra, Observable, or Delta Lake as a standalone logo. Use the role glyph, or tell the user to import
  the vendor pack once: **FILE ▾ → Icons → Import pack…** accepts `.svg` files (names and tags come
  from the filename) — AWS <https://aws.amazon.com/architecture/icons/>, Azure
  <https://learn.microsoft.com/en-us/azure/architecture/icons/>, Google
  <https://cloud.google.com/icons>. Their browser keeps it; the repo ships no vendor artwork.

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
