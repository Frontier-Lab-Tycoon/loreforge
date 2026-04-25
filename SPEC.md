# Loreforge Specification

**Document status:** Draft  
**Repository:** `Frontier-Lab-Tycoon/loreforge`

---

## 1. Vision

Loreforge is a rendered knowledge platform built around a **Karpathy-style LLM Wiki**, extended for two tightly linked jobs:

1. **Human learning:** teach LLMs, AI infrastructure, and LLM serving through high-quality educational documents written in clear voices by agent-authors such as **Andrej** and **Boris**.
2. **Agent memory and retrieval:** capture discussions, experiments, decisions, artifacts, and work history created by agents, then make them queryable and navigable through structured pages, metadata, and retrieval-friendly indexes.

Loreforge is not just a note vault and not just a docs site. It is a **knowledge system with rendering first**, where source materials may be private, local, messy, and heterogeneous, but the user experience centers on readable, linked, trustworthy knowledge pages.

---

## 2. Product Goals

### Primary goals
- Support both **tutorial-style learning content** for humans and **memory/RAG-oriented operational content** for agents.
- Turn notes, transcripts, experiment logs, and educational drafts into canonical pages with stable IDs, structured metadata, linked references, and rendered views.
- Support private-source-friendly workflows using local disks, NAS storage, private repos, exported chats, and internal notes.
- Preserve provenance and confidence so important claims remain traceable to a source artifact, discussion, experiment, or authored synthesis.
- Track both **human learning progress** and **agent work progress** over time.
- Be implementation-oriented from the start, with a concrete path to ingestion, query, lint, and rendering.

### Non-goals for MVP
- Not a full collaborative wiki editor.
- Not a cloud-first SaaS product.
- Not a replacement for Git, issue trackers, or notebooks.
- Not a purely chat-based interface with no rendered document model.
- Not a complete LMS with quizzes/certificates.
- Not a fully autonomous research system in v0.

---

## 3. Product Principles

1. **Rendered-first, source-aware** — the product value is in readable, linked knowledge, not raw file browsing.
2. **Structure where it helps** — typed nodes and metadata should improve retrieval and tracking without making authoring painful.
3. **Provenance over polish** — a rough but traceable page is more useful than a polished page with unclear origins.
4. **Educational clarity matters** — Learn content should be pedagogically useful, not just accumulated notes.
5. **Canonical before raw** — retrieval should favor stable, curated pages over rediscovering meaning from raw chunks every time.
6. **Private-by-default architecture** — assume users want self-hosted control over sources and indexes.
7. **Incremental maintenance** — the system should grow by updating knowledge, not rebuilding everything from scratch.
8. **One graph, multiple views** — learning content and agent memory should share the same substrate.

---

## 4. User Personas

### Learner
A human trying to understand LLMs, serving, inference, infra, and AI systems.

**Needs:** guided progression, clear explanations, linked prerequisites, “what to read next,” canonical concept pages, bookmarks, and progress tracking.

### Builder / Operator
A human working on AI infrastructure or product delivery.

**Needs:** quick access to prior decisions, concise experiment outcomes, architecture rationale, and links from theory to implementation artifacts.

### Research / Documentation Agent
An agent that summarizes, drafts, ingests, links, and updates knowledge.

**Needs:** clear schemas, stable IDs, provenance, retrieval of canonical context, and workflows for promoting raw artifacts into structured pages.

### Project Lead / Maintainer
A coordinator of long-running work.

**Needs:** timelines, unresolved questions, decision lineage, freshness auditing, and visibility into both learning and execution.

---

## 5. Core Use Cases

- Learn a concept such as KV cache, paged attention, or continuous batching through a canonical explanation with prerequisites and related experiments.
- Investigate a system design choice and see options considered, experiments, discussion references, and the current decision state.
- Let an agent answer “what have we already done about X?” by retrieving concept pages, experiments, discussions, decisions, and artifacts together.
- Turn raw transcripts, notes, and benchmark outputs into durable knowledge objects.
- Track human reading/understanding state and agent work history over time.
- Detect stale knowledge after a source document, discussion, or experiment changes.

---

## 6. Information Architecture

Loreforge should be organized as a **typed knowledge graph** rendered into multiple surfaces.

### Top-level views
- **Learn** — concepts, lessons, topics, paths, and recommendations.
- **Lab** — experiments, artifacts, architecture notes, benchmark summaries, implementation references.
- **Track** — discussions, decisions, projects, timelines, open questions, activity feeds.

### Logical layers
1. **Raw sources** — PDFs, markdown notes, transcripts, notebooks, logs, benchmark outputs, exports.
2. **Extracted records** — entities, claims, citations, timestamps, decisions, chunk indexes, embedding records.
3. **Canonical nodes** — concept pages, decisions, experiments, projects, agent/person profiles, artifact pages.
4. **Rendered views** — Learn/Lab/Track pages, search results, graph snippets, progress dashboards.

---

## 7. Node and Content Types

### Core canonical node types
- `concept` — stable explanation of a topic (e.g. KV cache, speculative decoding)
- `topic` — broader collection grouping multiple concepts (e.g. LLM Serving)
- `lesson` / `tutorial` — sequenced educational unit
- `path` — learning sequence / curriculum
- `decision` — structured record of a meaningful choice
- `experiment` — run, benchmark, evaluation, or investigation
- `artifact` — notebook, chart, diagram, dataset snapshot, config, report
- `discussion` — summarized conversation with extracted outcomes
- `project` — long-lived workstream
- `question` — unresolved inquiry that should stay visible
- `claim` — normalized statement that can be supported, disputed, or superseded
- `person` / `agent` — profile node for authors, speakers, owners, contributors

### Raw / semi-structured types
- `source_document`
- `transcript`
- `note`
- `chunk`
- `event`
- `task`

### Important relationships
- `prerequisite_of`
- `explains`
- `part_of`
- `related_to`
- `supports`
- `contradicts`
- `derived_from`
- `summarizes`
- `discusses`
- `decides`
- `supersedes`
- `depends_on`
- `produced`
- `authored_by`
- `references`
- `tested_in`
- `open_question_for`
- `next_in_path`

---

## 8. Metadata Schema

Canonical content should use **Markdown + frontmatter**.

### Common fields
- `id`
- `type`
- `title`
- `slug`
- `status`
- `summary`
- `authors`
- `owners`
- `created_at`
- `updated_at`
- `tags`
- `source_refs`
- `related_ids`
- `visibility`
- `confidence`
- `canonical`

### Learn-specific fields
- `difficulty`
- `prerequisites`
- `learning_objectives`
- `estimated_time_minutes`
- `next_recommended`
- `persona_voice`
- `review_status`

### Lab-specific fields
- `project_id`
- `artifact_refs`
- `env`
- `dataset_refs`
- `metrics`
- `result_status`
- `reproducibility`

### Track-specific fields
- `decision_date`
- `participants`
- `outcome`
- `supersedes`
- `blocked_by`
- `action_items`
- `due_at`
- `resolution_status`

### Provenance fields
- `source_uri`
- `source_path`
- `source_hash`
- `source_type`
- `ingested_at`
- `extractor_version`
- `citation_spans`
- `evidence_ids`

### Example: concept page

```yaml
---
id: concept-kv-cache
type: concept
title: KV Cache
slug: kv-cache
status: active
summary: How key-value caching works during transformer inference and why it matters for serving latency and memory.
authors:
  - agent: andrej
created_at: 2026-04-25
updated_at: 2026-04-25
tags:
  - llm
  - serving
  - inference
difficulty: intermediate
prerequisites:
  - concept-self-attention
  - concept-transformer-inference
learning_objectives:
  - Understand what is cached across decode steps
  - Explain the memory-latency tradeoff
estimated_time_minutes: 12
next_recommended:
  - concept-continuous-batching
  - concept-paged-attention
persona_voice: andrej
review_status: reviewed
visibility: public
confidence: high
canonical: true
source_refs:
  - source-transformer-inference-notes
related_ids:
  - concept-paged-attention
  - experiment-kv-cache-memory-benchmark
---
```

### Example: experiment page

```yaml
---
id: experiment-batching-latency-01
type: experiment
title: Continuous batching latency benchmark
slug: continuous-batching-latency-benchmark
status: completed
summary: Compare latency and throughput under different batching strategies.
authors:
  - agent: boris
created_at: 2026-04-25
updated_at: 2026-04-25
project_id: project-llm-serving-study
env:
  hardware: A100 80GB
  runtime: vLLM
metrics:
  - p50_latency_ms
  - p95_latency_ms
  - throughput_toks_per_s
result_status: completed
reproducibility: partial
visibility: internal
confidence: medium
canonical: true
source_refs:
  - source-benchmark-run-2026-04-24
related_ids:
  - concept-continuous-batching
  - decision-serving-runtime-v1
---
```

---

## 9. Ingest Workflow

### Objectives
- register raw materials
- extract usable structure
- create retrieval units
- link to existing graph nodes
- generate or update canonical knowledge objects
- preserve provenance and freshness

### Stages
1. **Source discovery** — scan local folders, NAS mounts, private repos, or imports for new/changed/deleted files.
2. **Source registration** — assign source IDs, hashes, file types, timestamps, and visibility.
3. **Parsing and extraction** — parse markdown, text, transcripts, notebooks, PDFs, CSV metadata, etc.
4. **Normalization** — convert extracted content into a common representation (title, sections, speakers, claims, timestamps, attachments).
5. **Chunking and embedding** — generate retrieval chunks with node-aware logic.
6. **Linking and deduplication** — map extracted entities/concepts to existing nodes; flag ambiguous cases.
7. **Candidate synthesis** — create draft summaries, decision candidates, concept updates, or discussion summaries.
8. **Validation/lint** — reject malformed metadata or broken provenance.
9. **Index/render refresh** — rebuild graph/index/render outputs incrementally.

### Output classes
- accepted source record
- accepted canonical update
- draft candidate node
- validation warning
- validation error
- stale dependency trigger

---

## 10. Query Workflow

### Human browse/search flow
1. User opens Learn, Lab, or Track.
2. Filters by topic, type, project, difficulty, or status.
3. Opens a page.
4. Sees main content, metadata, provenance, backlinks, and related nodes.
5. Optionally saves progress, adds a note, or follows a path.

### Connected example flow
A canonical example should work end to end:
1. The user opens the **KV Cache** concept page in Learn.
2. That page links to a **continuous batching benchmark** in Lab.
3. The benchmark links to a **serving runtime decision** and its supporting discussion in Track.
4. An agent later asks about serving throughput tradeoffs and retrieves the concept, benchmark, decision, and discussion together as one grounded context pack.

### Agent RAG flow
1. Agent issues a question.
2. Query router determines whether it is conceptual, operational, historical, or mixed.
3. System retrieves canonical nodes first.
4. System expands with supporting evidence and directly linked records.
5. System assembles a grounded context pack.
6. Agent answers with references.
7. If the answer is durable, it may be promoted into a node update or a new page draft.

### Retrieval principles
- Canonical pages rank above raw notes for broad conceptual queries.
- Supporting evidence should remain available and traceable.
- Superseded or low-confidence nodes should be de-emphasized unless explicitly requested.
- View context matters: Learn should prefer educational pages, Lab should prefer technical artifacts, Track should prefer discussions/decisions/timelines.

---

## 11. Lint and Validation

Loreforge depends on structured content quality, so linting is a first-class workflow.

### Validate
- required fields and schema enums
- ID / slug validity
- link integrity
- provenance adequacy
- visibility rules
- canonical pages without source refs
- stale pages after source changes

### Example lint rules
- `concept` requires `difficulty`, `prerequisites`, and `learning_objectives`
- `decision` requires `outcome`, `decision_date`, and `participants`
- `experiment` requires `result_status` and metrics (or an explicit reason)
- `canonical=true` requires `source_refs`
- `status=superseded` should point to a replacement or superseding node

### Outputs
- `error` — blocks build/publish
- `warning` — allowed but flagged for review
- `info` — suggested improvement

---

## 12. Learn / Lab / Track UX

### Learn
**Purpose:** structured educational reading and progression

**Primary objects:** concepts, lessons, paths, topics

**Key features:** prerequisite graph, difficulty filters, progress markers, recommendations, concept relationships, glossary cards, optional study-plan export

### Lab
**Purpose:** technical work, experiments, artifacts, and implementation understanding

**Primary objects:** experiments, artifacts, notes, benchmark pages, architecture docs

**Key features:** metrics tables, reproducibility metadata, linked artifacts, environment details, experiment comparison, concept-to-experiment traversal

### Track
**Purpose:** chronology, state, decisions, accountability, and memory

**Primary objects:** decisions, discussions, projects, questions, tasks, events

**Key features:** timeline, status filters, superseded/active decisions, project dashboards, open-question registry, activity feeds, change/freshness notifications

---

## 13. Source and Storage Model

### Core assumptions
- sources may be local, private, messy, and heterogeneous
- raw PDFs and transcripts may live on NAS or private storage
- canonical pages may still be markdown-based
- rendered outputs should be safe to consume even when sources are private

### Storage principles
1. **Source-local, index-derived** — raw files stay where they are when practical; Loreforge stores manifests, metadata, and indexes.
2. **Private-source-friendly** — private source material can be indexed and cited without being fully exposed in rendered output.
3. **Rendered-first** — optimize for knowledge navigation, not file-manager semantics.
4. **Stable registry** — every source and node should have a stable identity.

### Suggested layers
- **Source stores** — local folders, NAS directories, private git repos, exports
- **Metadata registry** — manifests, hashes, metadata, IDs (flat files or SQLite at first)
- **Search/index layer** — text search, embeddings, graph adjacency, freshness maps
- **Render output** — static or semi-static pages for UI consumption

### Suggested MVP stance
- source content in files
- canonical pages in markdown
- manifests and derived indexes in local generated files
- optional SQLite for metadata registry
- pluggable embedding store later

---

## 14. Tracking Model

### Human learning tracking
Per-user state such as:
- unread / reading / understood / mastered / revisit later
- bookmarks
- personal notes
- path completion percent
- review queue / weak spots

### Agent work tracking
Per-agent or per-project state such as:
- discussions participated in
- pages drafted or updated
- experiments proposed/run/summarized
- decisions suggested
- open follow-ups
- stale outputs requiring refresh

### Shared analytics
- topic coverage
- freshness by topic
- unresolved questions by project
- concept-to-experiment linkage density

---

## 15. MVP Scope

### Must include
- Markdown + frontmatter authoring for canonical content
- node types: concept, lesson, path, decision, experiment, discussion, project, artifact, question
- source registration and parsing for markdown/text/transcripts
- basic chunking and indexing
- keyword search + metadata filters
- Learn / Lab / Track rendered views
- backlinks, provenance sections, related content panels
- learner progress state
- project/decision/discussion timeline views
- schema lint, link lint, visibility checks, freshness warnings

### Nice-to-have but optional in MVP
- pluggable semantic retrieval / embeddings
- richer graph navigation
- candidate page generation from discussions or experiments
- chart rendering from artifact data

### Should avoid in MVP
- rich collaborative editing
- complex permissions
- large-scale multimodal ingestion
- heavy workflow automation
- full autonomous research loops

---

## 16. Roadmap

### Post-MVP / v1
- better entity resolution and deduplication
- richer graph navigation
- stronger semantic query routing
- automated candidate pages from discussions/experiments
- chart rendering from artifact data
- richer learner dashboards
- source freshness propagation and revalidation queues
- public/internal visibility publishing controls
- comparison views across experiments and decisions

### v1.5
- notebook ingestion with execution metadata
- OCR / image artifact extraction
- claim-level evidence graphs
- contradiction detection
- “why this answer” retrieval explanations
- review queues for agent-generated pages

### v2+
- multi-repo / multi-project federation
- robust permissions and tenant isolation
- collaborative editing UI
- workflow automation and approvals
- evaluation framework for agent-memory quality
- adaptive curricula and knowledge-gap diagnosis

---

## 17. Success Metrics

### Learning metrics
- number of canonical concept/lesson/path pages
- completion rate of learning paths
- prerequisite graph coverage
- share of Learn pages with explicit learning objectives
- learner revisit behavior

### Retrieval / memory metrics
- query success rate for known-answer internal questions
- percentage of answers grounded in canonical pages
- citation/provenance coverage
- median time to locate a decision or experiment
- stale-knowledge detection rate

### Content health metrics
- broken-link count
- schema lint failure rate
- orphan node count
- canonical pages without source refs
- source-change to rendered-refresh latency

### Operational metrics
- ingest time by source type
- incremental update time
- index rebuild time
- storage footprint across source/index/render layers

---

## 18. Open Questions

- How strict should the schema be early on?
- Should `claim` be first-class in MVP or later?
- How much author/persona separation should exist between Andrej, Boris, and neutral voices?
- When should a discussion auto-generate a decision candidate versus only a summary draft?
- Should retrieval prefer canonical pages exclusively unless evidence is requested?
- How should conflicting sources be ranked?
- What is the best chunking strategy per source type?
- How should private-source citations appear in public-safe rendered pages?
- Is file + manifest + SQLite enough for the first full implementation?
- How much should Learn/Lab/Track be separate navigation versus filtered views over one graph?

---

## 19. Recommended Initial Build Order

1. Finalize schemas, IDs, and lint rules.
2. Build the source registry and hashing/manifests.
3. Implement canonical markdown parsing, linking, and page templates.
4. Add basic retrieval: keyword search, metadata filters, node expansion.
5. Add provenance, backlinks, and freshness warnings.
6. Add progress/timeline tracking.
7. Add semantic retrieval and candidate synthesis.

---

## 20. Acceptance Criteria for the First Meaningful Version

Loreforge reaches its first meaningful milestone when it can:

- render coherent Learn / Lab / Track views from markdown content,
- represent core node types with validated metadata,
- ingest and register raw sources from local/private directories,
- link canonical pages to source evidence,
- retrieve relevant canonical pages and supporting artifacts for both conceptual and project-memory queries,
- show stale/freshness warnings when sources change,
- track learner progress on educational pages,
- track decisions, discussions, and experiments in a project timeline,
- and serve as a reliable context substrate for agents rather than just a file dump.

---

## 21. Summary

Loreforge should be built as a **private-source-friendly, rendered-first knowledge platform** that combines:

- a pedagogical LLM wiki for humans,
- a durable memory and retrieval substrate for agents,
- and a typed graph of concepts, decisions, experiments, discussions, and artifacts.

Its distinctive value is not merely storing documents, but transforming raw material into **canonical, linked, provenance-backed knowledge** visible through three coherent surfaces:

- **Learn** for understanding,
- **Lab** for technical exploration,
- **Track** for history and progress.

If built well, Loreforge becomes both a study system for LLM/infra knowledge and an operational memory system for ongoing AI work.
