# Loreforge

**Loreforge** is a rendered knowledge platform for learning, building, and remembering in the age of LLMs.

It starts from a simple idea: a **Karpathy-style LLM Wiki** is useful, but not sufficient. We also need a system that turns scattered notes, experiments, decisions, and artifacts into **connected, queryable knowledge** for both humans and agents.

**Loreforge = lore + forge**: a place that forges raw information into usable knowledge.

---

## Why this exists

Important knowledge about LLMs usually lives in too many disconnected places:

- educational docs and explainers
- experiment logs and benchmark notes
- architecture decisions
- deployment runbooks
- chat discussions
- generated artifacts from agents
- unresolved questions and follow-up tasks

GitHub markdown is excellent for versioning documents, but weak at preserving **context, linkage, provenance, progress, and retrieval** across all of the above.

The result is predictable:

- humans struggle to learn from real project history
- agents forget prior work and repeat effort
- teams lose the reasoning behind decisions
- knowledge becomes stale, fragmented, and hard to reuse

---

## The product idea

Loreforge is a **rendered knowledge system** built around two linked purposes:

1. **Human learning**
   A structured, readable knowledge base for learning LLMs, AI infrastructure, and serving systems through educational documents written by agents such as **Andrej** and **Boris**.

2. **Agent memory / RAG**
   A persistent memory layer over discussions, experiments, decisions, artifacts, and project history so agents can retrieve relevant context and continue work coherently.

These are not separate systems. The same corpus that helps humans learn should also help agents reason, search, summarize, and act.

---

## Core principles

### 1. Knowledge should be rendered, not just stored
Markdown is a good source format, but the product should present knowledge as a navigable experience: linked concepts, timelines, dependencies, references, and related work.

### 2. Learning and execution should share the same substrate
Tutorials, experiment notes, architecture docs, and decision records should reinforce one another instead of living in separate silos.

### 3. Provenance matters
Every important claim, summary, and artifact should be traceable back to a source: a document, discussion, run, decision, or agent output.

### 4. Agent memory must be first-class
Loreforge is not just documentation. It is also a memory system for AI collaborators: what was tried, what worked, what failed, and why.

### 5. Progress should be visible
Both **human learning progress** and **agent work progress** should be trackable over time.

---

## Main views

### Learn
A structured learning surface for LLMs, inference, serving, infra, and systems thinking. It answers: **what is this, why does it matter, and what should I learn next?**

Examples:
- How KV cache works
- What makes vLLM fast
- Paged attention, batching, and throughput
- Quantization tradeoffs
- Serving stack design from GPU to API

### Lab
A working memory and artifact view for real project activity. It answers: **what did we try, what happened, and what evidence do we have?**

Examples:
- experiments and benchmarks
- prompts and outputs
- architecture sketches
- datasets and evaluations
- implementation notes
- lessons learned

### Track
A timeline and state view for progress and decisions. It answers: **what changed, who did what, and what still needs attention?**

Examples:
- what changed
- what decisions were made
- what remains unresolved
- what a human has learned
- what an agent has already done

### One connected workflow
A single topic should flow naturally across all three views.

Example:
1. In **Learn**, a reader studies `KV Cache` and sees why it matters for latency and memory.
2. In **Lab**, that page links to an experiment comparing batching strategies and memory pressure.
3. In **Track**, the same thread links to a decision on serving runtime choice plus the discussion that led there.
4. Later, an agent can retrieve all of that as one grounded context pack instead of rediscovering it from raw chats and files.

---

## Why GitHub-only markdown is not enough

GitHub is an excellent place to version documents. It is not, by itself, a complete knowledge product.

What’s missing:

- graph views of concepts and dependencies
- cross-document semantic retrieval
- structured metadata over docs, discussions, experiments, and decisions
- progress tracking for humans and agents
- artifact-aware navigation
- source-backed RAG over canonical knowledge
- rendered experiences that are easier to consume than raw files

Loreforge keeps markdown as a source of truth, but adds the layer that makes it usable as a living knowledge system.

---

## High-level architecture

Loreforge can be thought of as four layers:

### 1. Source layer
Raw inputs such as:
- markdown docs
- ADRs / decision logs
- experiment outputs
- discussion transcripts
- task histories
- agent-produced artifacts

### 2. Structuring layer
Processing that turns raw files into connected knowledge:
- parsing and chunking
- metadata extraction
- entity and concept linking
- citation / provenance mapping
- tagging by topic, project, agent, and time

### 3. Memory + retrieval layer
A retrieval system for both browsing and agent use:
- full-text search
- semantic search / embeddings
- graph-style relationships
- source-aware RAG
- context assembly for agent workflows

### 4. Rendered product layer
The user-facing application:
- Learn view
- Lab view
- Track view
- concept pages
- timelines
- related artifacts
- progress dashboards

---

## Near-term MVP

The MVP should prove that Loreforge is more than a wiki.

### MVP goals
- ingest a small corpus of markdown docs, notes, and project artifacts
- render them into a simple web knowledge interface
- support concept linking and related-document navigation
- provide basic search and retrieval for both humans and agents
- track lightweight human learning progress
- track lightweight agent work history and decisions

### A practical first slice
- **Learn:** 10–20 high-quality educational docs on LLMs / serving / infra
- **Lab:** experiment notes, benchmark summaries, and design artifacts
- **Track:** decision log, project timeline, and unresolved questions
- **Retrieval:** source-backed semantic search over all of the above
- **UI:** a simple, fast, document-first experience with strong linking

If this works, Loreforge becomes a foundation for a much larger system: a shared memory and learning environment for human-agent collaboration.

---

## What Loreforge is trying to become

Not just a wiki.
Not just a docs site.
Not just a vector database over notes.

**Loreforge is a practical knowledge engine** for:
- learning difficult technical systems
- preserving project memory
- helping agents continue work intelligently
- turning information into reusable understanding

---

## Status

Early repository. `README.md` defines the product direction. `SPEC.md` contains the detailed product and system spec.
