# Icons: `icon:` vs `brand:`


- `icon:` paints a **bundled monochrome glyph** in the shape's outline colour. It works offline,
  costs nothing in the document, and matches the diagram's palette. Prefer it. A name the pack
  does not know is fetched as a colour logo instead, which needs the network: write
  `icon: etl service` (a role), not `icon: dbt`.
- In `style: clean` give **every card** an `icon:` or `brand:`. A card with neither falls back
  to the plain box glyph (a rounded rectangle), which reads as a broken/missing icon.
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
  `load balancer`, `key vault`, `identity`, `lineage`, `catalog`, `etl service`, `data mart`;
  role glyphs for the gaps: `file` → File, `csv` → Table format, `csv file` → CSV file,
  `spreadsheet` → Spreadsheet, `container`/
  `podman` → Container (no Podman brand glyph — name the runtime and container in `sub:`;
  `docker` stays the Docker brand glyph), `browser`/`navegador` → Browser, `data quality`/
  validation → Data quality, `dashboard` → BI workspace, `quarantine`/rejected → Blocked,
  generic `api`/REST → API (`fastapi` is FastAPI).
- Data, software and infrastructure role glyphs (write them by their role name):
  `unstructured data` (media/raw files), `file transfer` (`ftp`/`sftp`/`upload`/`download`),
  `data contract` (`contract`/`sla`), `policy` (`governance`/`compliance`/`audit`),
  `privacy` (`pii`/`gdpr`/`masking`), `search index` (`search`/`full text search`),
  `cache` (`caching`/`in memory`), `service` (`microservice`/`backend`), `source code`
  (`code`/`repo`), `package` (`library`/`sdk`/`dependency`), `terminal` (`cli`/`shell`),
  `ci/cd` (`devops`/`release`/`deployment`), `test` (`testing`/`qa`), `mobile app`
  (`mobile`/`ios`/`android`), `server` (`vm`/`host`/`instance`), `block storage`
  (`disk`/`volume`/`ebs`), `firewall` (`waf`/`security group`), `logs` (`log`/`syslog`),
  `cost` (`finops`/`billing`/`budget`).
- Architecture, data-lifecycle and platform role glyphs (Hugeicons Stroke
  Rounded free set; write them by role name):
  `blueprint`, `drafting compass`, `layers`, `stacked layers`, `component`, `blocks`,
  `flowchart`, `flow`, `connected flow`, `dependency graph`, `data relationships`,
  `hierarchy`, `schema`, `merge`, `split`, `diff`, `timeline`;
  `data sync` (sync/mirror; `cdc` still resolves to Replication), `backup`, `archive`,
  `data search`, `data import`, `data export`, `cloud ingest`, `cloud egress`,
  `query acceleration`, `recurring sync`, `scheduler`, `csv file`, `spreadsheet`;
  `validation gate`, `audit`, `data steward`, `access control`, `encryption`,
  `two-factor auth` (`mfa`), `security check`, `cloud config`, `cloud sync`,
  `cloud alert`, `cloud server`, `router`, `ethernet port`, `wireless`, `antenna`,
  `cpu`, `gpu`, `server stack`, `memory`, `microchip`, `hard drive`, `git branch`,
  `git merge`, `git pull request`, `code markup`, `webhook`, `monitor` (a display;
  `monitoring` stays the observability role), `key` (a credential; `key vault` stays
  the vault), `metadata tags`.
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
