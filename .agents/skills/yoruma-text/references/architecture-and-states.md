# Architecture and capability-map conventions

Use `theme: data` and `style: clean` for these maps. The colours below are the curated
clean palette; on the canvas `CLASSIC / CLEAN` gives a hand-drawn page the same look, and
new native shapes inherit it.

## Reading like a data architect

Name the zones after lifecycle stages and let the arrows run left to right:
**Sources → Ingest → Transform → Serve → Consume**. Put governance and metadata, and
platform and control, in two compact `lane: bottom` zones under the flow; they hug their
cards and sit side by side. Add `stretch: true` only when a plane must span the foot of
the diagram. ML and retrieval are not lanes: they read the same zones and then go their
own way, so they get a diagram of their own beside the flow.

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

The cross-cutting concerns are **two compact bottom lanes**, `lane: bottom` zones drawn
side by side in this order — use `dir: right` so each stacks its cards in a narrow column,
or `stretch: true` when a band should span the flow as a full-width row:

| Band | Zone `color:` |
|---|---|
| Governance & metadata | `#4263EB` indigo |
| Platform & control | `#343A40` charcoal |

Governance & metadata carries the catalog, lineage, quality, privacy, contracts, retention
and audit that make data trustworthy (`metadata tags`, `schema`, `data relationships`,
`validation gate`, `backup`, `archive`, `data steward`, `audit`). Platform & control carries
access, identity, orchestration, CI/CD, infrastructure as code, observability, security and
cost — how the platform is run (`access control`, `encryption`, `security check`, `router`,
`cloud server`, `cloud config`, `cloud sync`, `server stack`, `cpu`, `gpu`, `memory`,
`hard drive`, `git branch`, `git merge`, `scheduler`). Follow the reference's own split:
identity belongs with the platform band, contracts with the governance one, and a capability
name beats a product name.

| Stage | Role (`icon:`) | Loop (`anim:`) | State (`icon:` on a tile) |
|---|---|---|---|
| Sources | `object storage`, `file`, `queue`, `cloud ingest`, `webhook` | `loading` | `success`, `error` |
| Ingest | `pipeline`, `etl service`, `replication`, `data sync`, `file transfer` | `uploading`, `sync` | `error`, `warning` |
| Backfill | `pipeline`, `data import` | `progress` at `speed: 0.5` | `warning` |
| Transform | `etl service`, `stream processor`, `flow`, `flowchart` | `progress`, `typing` | `retry`, `error` |
| Serve | `data warehouse`, `dashboard`, `api`, `data export`, `query acceleration` | `poll` | `success`, `stale` |
| Operate | `workflow`, `monitoring`, `scheduler`, `recurring sync`, `cloud alert` | `heartbeat`, `poll`, `throttle` | `down`, `saturated` |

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
| Available / Disponible | `tint: true` + `color: "#099268"` | exists and is in use |
| Partial / Parcial | `tint: true` + `color: "#F6B26B"` | exists, covers part of it |
| Not available / No disponible | `dash: true` + `color: "#657486"` | missing (white card, dashed gray) |
| Not applicable / No aplica | `tint: true` + `color: "#9FA8B2"` | out of scope for this domain |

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
  stretched cross-cutting bands in unlinked rows, one state per card with the reason in `sub:`, and the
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
