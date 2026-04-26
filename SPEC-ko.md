# Loreforge 상세 스펙

**문서 상태:** Draft  
**레포지토리:** `Frontier-Lab-Tycoon/loreforge`

---

## 1. 비전

Loreforge는 **Karpathy 스타일의 LLM Wiki**를 확장한 rendered knowledge platform입니다. 목표는 서로 긴밀히 연결된 두 가지입니다.

1. **사람의 학습** — Andrej, Boris 같은 에이전트가 작성한 고품질 교육 문서를 통해 LLM, AI 인프라, LLM serving을 배울 수 있게 한다.
2. **에이전트 메모리와 retrieval** — 에이전트가 만든 논의, 실험, 결정, 산출물, 작업 히스토리를 구조화해 다시 검색하고 이어서 활용할 수 있게 한다.

Loreforge는 단순 노트 저장소도, 단순 docs site도 아닙니다. 원본 소스는 private/local/messy/heterogeneous할 수 있지만, 사용자는 **읽기 쉽고 연결되며 신뢰 가능한 지식 페이지**를 중심으로 경험해야 합니다.

---

## 2. 제품 목표

### 주요 목표
- 사람을 위한 **교육형 지식**과 에이전트를 위한 **memory/RAG형 운영 지식**을 동시에 지원한다.
- 노트, transcript, 실험 로그, 교육 초안을 stable ID, 구조화된 metadata, linked reference, rendered view를 가진 canonical page로 바꾼다.
- local disk, NAS, private repo, export된 chat, internal note를 포함하는 private-source-friendly workflow를 지원한다.
- 중요한 claim이 source artifact, discussion, experiment, authored synthesis로 추적 가능하도록 provenance와 confidence를 유지한다.
- **사람의 학습 진행도**와 **에이전트의 작업 진행도**를 함께 추적한다.
- ingest/query/lint/render까지 이어지는 실제 구현 경로를 처음부터 고려한다.

### MVP 비목표
- 완전한 실시간 협업 위키 에디터
- cloud-first SaaS
- Git, issue tracker, notebook의 완전한 대체제
- rendered document model 없이 chat만 있는 인터페이스
- 퀴즈/수료증 중심 LMS
- v0 단계의 완전 자율 연구 시스템

---

## 3. 제품 원칙

1. **Rendered-first, source-aware** — 제품 가치는 raw file browsing이 아니라 읽기 쉬운 linked knowledge에 있다.
2. **필요한 곳에 구조화** — typed node와 metadata는 retrieval과 tracking을 돕되 authoring을 지나치게 어렵게 만들면 안 된다.
3. **Polish보다 provenance** — 다듬어진 문서보다 출처가 명확한 문서가 더 가치 있다.
4. **교육적 명확성** — Learn 콘텐츠는 단순 노트 집합이 아니라 실제로 배우기 좋은 문서여야 한다.
5. **Canonical before raw** — retrieval은 매번 raw chunk에서 의미를 재발견하기보다 curated page를 우선 사용해야 한다.
6. **Private-by-default** — source와 index에 대한 self-hosted control을 기본 가정으로 둔다.
7. **Incremental maintenance** — 매번 전체를 재생성하기보다 지식을 점진적으로 갱신해야 한다.
8. **하나의 그래프, 여러 뷰** — 학습 콘텐츠와 에이전트 메모리는 같은 substrate를 공유해야 한다.

---

## 4. 사용자 페르소나

### Learner
LLM, inference, serving, infra, AI system을 배우려는 사람.

**Needs:** guided progression, clear explanation, prerequisite link, “다음에 읽을 것”, canonical concept page, bookmark, progress tracking

### Builder / Operator
AI 인프라 또는 제품 전달을 담당하는 사람.

**Needs:** prior decision lookup, concise experiment outcome, architecture rationale, theory-to-artifact linking

### Research / Documentation Agent
요약, 초안 작성, ingest, linking, update를 수행하는 에이전트.

**Needs:** clear schema, stable ID, provenance, canonical context retrieval, raw artifact를 structured page로 승격시키는 workflow

### Project Lead / Maintainer
장기 작업을 조율하는 사람.

**Needs:** timeline, unresolved question, decision lineage, freshness audit, 학습과 실행 모두에 대한 visibility

---

## 5. 핵심 유스케이스

- KV cache, paged attention, continuous batching 같은 개념을 prerequisite와 관련 실험이 연결된 canonical explanation으로 학습한다.
- 특정 설계 선택에 대해 어떤 옵션을 검토했고 어떤 실험과 논의가 있었는지 본다.
- 에이전트가 “우리가 X에 대해 이미 무엇을 했는가?”를 concept / experiment / discussion / decision / artifact를 함께 검색해서 답한다.
- raw transcript, note, benchmark output을 durable knowledge object로 바꾼다.
- 사람의 읽기/이해 상태와 에이전트 작업 히스토리를 시간축으로 추적한다.
- source가 바뀌었을 때 stale knowledge를 탐지한다.

---

## 6. 정보 구조

Loreforge는 **typed knowledge graph**를 기반으로 여러 surface에 렌더링되어야 합니다.

### Top-level view
- **Learn** — concept, lesson, topic, path, recommendation
- **Lab** — experiment, artifact, architecture note, benchmark summary, implementation reference
- **Track** — discussion, decision, project, timeline, open question, activity feed

### 논리 계층
1. **Raw sources** — PDF, markdown note, transcript, notebook, log, benchmark output, export
2. **Extracted records** — entity, claim, citation, timestamp, decision, chunk index, embedding record
3. **Canonical nodes** — concept page, decision, experiment, project, agent/person profile, artifact page
4. **Rendered views** — Learn/Lab/Track page, search result, graph snippet, progress dashboard

---

## 7. 노드와 콘텐츠 타입

### 핵심 canonical node
- `concept` — 안정적인 개념 설명
- `topic` — 여러 concept를 묶는 큰 주제
- `lesson` / `tutorial` — 순차적 교육 단위
- `path` — learning sequence / curriculum
- `decision` — 중요한 선택의 구조화된 기록
- `experiment` — run, benchmark, evaluation, investigation
- `artifact` — notebook, chart, diagram, dataset snapshot, config, report
- `discussion` — 결과를 추출한 논의 요약
- `project` — 장기 workstream
- `question` — 남겨둬야 하는 미해결 질문
- `claim` — 지지되거나 반박되거나 대체될 수 있는 진술
- `person` / `agent` — 작성자, 발화자, owner, contributor profile

### Raw / semi-structured type
- `source_document`
- `transcript`
- `note`
- `chunk`
- `event`
- `task`

### 중요한 relation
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

## 8. 메타데이터 스키마

Canonical content는 **Markdown + frontmatter**를 기본으로 합니다.

### 공통 필드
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

### Learn 전용 필드
- `difficulty`
- `prerequisites`
- `learning_objectives`
- `estimated_time_minutes`
- `next_recommended`
- `persona_voice`
- `review_status`

### Lab 전용 필드
- `project_id`
- `artifact_refs`
- `env`
- `dataset_refs`
- `metrics`
- `result_status`
- `reproducibility`

### Track 전용 필드
- `decision_date`
- `participants`
- `outcome`
- `supersedes`
- `blocked_by`
- `action_items`
- `due_at`
- `resolution_status`

### Provenance 필드
- `source_uri`
- `source_path`
- `source_hash`
- `source_type`
- `ingested_at`
- `extractor_version`
- `citation_spans`
- `evidence_ids`

### 예시: concept page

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

### 예시: experiment page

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

### 목표
- raw material 등록
- 쓸모 있는 구조 추출
- retrieval unit 생성
- 기존 graph node와 linking
- canonical knowledge object 생성/갱신
- provenance와 freshness 유지

### 단계
1. **Source discovery** — local folder, NAS mount, private repo, import에서 새 파일/변경 파일/삭제 파일 탐지
2. **Source registration** — source ID, hash, file type, timestamp, visibility 부여
3. **Parsing and extraction** — markdown, text, transcript, notebook, PDF, CSV metadata 등 파싱
4. **Normalization** — title, section, speaker, claim, timestamp, attachment를 공통 표현으로 변환
5. **Chunking and embedding** — node-aware logic으로 retrieval chunk 생성
6. **Linking and deduplication** — 기존 entity/concept에 매핑, 애매한 경우 review flag
7. **Candidate synthesis** — summary draft, decision candidate, concept update, discussion summary 생성
8. **Validation/lint** — malformed metadata, broken provenance 검사
9. **Index/render refresh** — graph/index/render output을 incrementally 갱신

### 출력 클래스
- accepted source record
- accepted canonical update
- draft candidate node
- validation warning
- validation error
- stale dependency trigger

---

## 10. Query Workflow

### Human browse/search flow
1. 사용자가 Learn / Lab / Track 중 하나를 연다.
2. topic, type, project, difficulty, status로 필터링한다.
3. 페이지를 연다.
4. 본문, metadata, provenance, backlink, related node를 본다.
5. progress 저장, note 추가, path 이동 등을 수행한다.

### Connected example flow
하나의 대표 예시는 끝까지 자연스럽게 이어져야 한다.
1. 사용자가 Learn에서 **KV Cache** concept page를 연다.
2. 그 페이지는 Lab의 **continuous batching benchmark**로 연결된다.
3. 그 benchmark는 Track의 **serving runtime decision** 및 supporting discussion으로 연결된다.
4. 이후 에이전트가 serving throughput tradeoff를 묻는 질문을 받으면, concept·benchmark·decision·discussion을 함께 하나의 grounded context pack으로 retrieval한다.

### Agent RAG flow
1. 에이전트가 질문을 한다.
2. query router가 conceptual / operational / historical / mixed 중 어느 유형인지 결정한다.
3. 시스템은 canonical node를 우선 retrieval한다.
4. supporting evidence와 directly linked record를 확장한다.
5. grounded context pack을 조립한다.
6. 에이전트가 reference와 함께 응답한다.
7. durable value가 있으면 node update나 new page draft로 승격할 수 있다.

### Retrieval 원칙
- broad conceptual query에서는 canonical page가 raw note보다 우선한다.
- supporting evidence는 항상 traceable하게 남아 있어야 한다.
- superseded node나 low-confidence node는 명시적으로 요청되지 않으면 낮게 노출한다.
- Learn는 educational page를, Lab은 technical artifact를, Track은 discussion/decision/timeline을 우선한다.

---

## 11. Lint와 Validation

Loreforge는 structured content quality에 의존하므로 linting이 일급 워크플로여야 합니다.

### 검사 항목
- required field와 enum
- ID / slug 유효성
- link integrity
- provenance adequacy
- visibility rule
- source ref가 없는 canonical page
- source 변경 이후 stale page

### 예시 규칙
- `concept`는 `difficulty`, `prerequisites`, `learning_objectives`를 가져야 한다.
- `decision`은 `outcome`, `decision_date`, `participants`를 가져야 한다.
- `experiment`는 `result_status`와 metric 또는 그 부재 사유를 가져야 한다.
- `canonical=true`이면 `source_refs`가 필요하다.
- `status=superseded`이면 replacement 또는 superseding node를 가리켜야 한다.

### 출력
- `error` — build/publish 차단
- `warning` — 허용하지만 review 필요
- `info` — 개선 제안

---

## 12. Learn / Lab / Track UX

### Learn
**목적:** 구조화된 교육 읽기와 progression

**주 객체:** concept, lesson, path, topic

**핵심 기능:** prerequisite graph, difficulty filter, progress marker, recommendation, concept relation, glossary card, study-plan export(선택)

### Lab
**목적:** technical work, experiment, artifact, implementation understanding

**주 객체:** experiment, artifact, note, benchmark page, architecture doc

**핵심 기능:** metrics table, reproducibility metadata, linked artifact, environment detail, experiment comparison, concept-to-experiment traversal

### Track
**목적:** chronology, state, decision, accountability, memory

**주 객체:** decision, discussion, project, question, task, event

**핵심 기능:** timeline, status filter, superseded/active decision, project dashboard, open-question registry, activity feed, freshness notification

---

## 13. Source와 Storage 모델

### 핵심 가정
- source는 local/private/messy/heterogeneous할 수 있다.
- raw PDF와 transcript는 NAS나 private storage에 둘 수 있다.
- canonical page는 markdown 기반일 수 있다.
- rendered output은 source가 private해도 안전하게 소비 가능해야 한다.

### Storage 원칙
1. **Source-local, index-derived** — raw file은 가능하면 원래 위치에 두고, Loreforge는 manifest/metadata/index를 관리한다.
2. **Private-source-friendly** — private source를 인덱싱하고 인용하되 rendered output에는 전부 노출하지 않을 수 있어야 한다.
3. **Rendered-first** — file manager semantics보다 knowledge navigation을 우선한다.
4. **Stable registry** — source와 node는 stable identity를 가져야 한다.

### 권장 계층
- **Source store** — local folder, NAS directory, private git repo, export
- **Metadata registry** — manifest, hash, metadata, ID (초기엔 flat file 또는 SQLite)
- **Search/index layer** — text search, embedding, graph adjacency, freshness map
- **Render output** — UI가 소비하는 static/semi-static page

### MVP 권장 구현
- source content는 file
- canonical page는 markdown
- manifest와 derived index는 local generated file
- metadata registry는 optional SQLite
- embedding store는 나중에 pluggable

---

## 14. Tracking 모델

### 사람의 학습 tracking
사용자별 상태:
- unread / reading / understood / mastered / revisit later
- bookmark
- personal note
- path completion percent
- review queue / weak spot

### 에이전트 작업 tracking
에이전트 또는 프로젝트별 상태:
- 참여한 discussion
- draft/update한 page
- 제안/실행/요약한 experiment
- suggestion한 decision
- open follow-up
- refresh가 필요한 stale output

### 공유 분석 지표
- topic coverage
- freshness by topic
- unresolved question by project
- concept-to-experiment linkage density

---

## 15. MVP 범위

### 반드시 포함
- canonical content를 위한 Markdown + frontmatter
- node type: concept, lesson, path, decision, experiment, discussion, project, artifact, question
- source registration과 markdown/text/transcript parsing
- basic chunking과 indexing
- keyword search + metadata filter
- Learn / Lab / Track rendered view
- backlink, provenance section, related content panel
- learner progress state
- project/decision/discussion timeline view
- schema lint, link lint, visibility check, freshness warning

### MVP에서 있으면 좋지만 선택적인 것
- pluggable semantic retrieval / embeddings
- richer graph navigation
- discussion/experiment 기반 candidate page generation
- artifact data 기반 chart rendering

### MVP에서 피할 것
- rich collaborative editing
- complex permission
- large-scale multimodal ingestion
- heavy workflow automation
- full autonomous research loop

---

## 16. 로드맵

### Post-MVP / v1
- better entity resolution / deduplication
- richer graph navigation
- stronger semantic query routing
- discussion/experiment 기반 automated candidate page
- artifact data 기반 chart rendering
- richer learner dashboard
- source freshness propagation / revalidation queue
- public/internal visibility publishing control
- experiment/decision comparison view

### v1.5
- notebook ingestion + execution metadata
- OCR / image artifact extraction
- claim-level evidence graph
- contradiction detection
- “why this answer” retrieval explanation
- agent-generated page review queue

### v2+
- multi-repo / multi-project federation
- robust permission / tenant isolation
- collaborative editing UI
- workflow automation / approval
- agent-memory quality evaluation framework
- adaptive curriculum / knowledge-gap diagnosis

---

## 17. 성공 지표

### Learning 지표
- canonical concept/lesson/path page 수
- learning path completion rate
- prerequisite graph coverage
- explicit learning objective가 있는 Learn page 비율
- learner revisit behavior

### Retrieval / memory 지표
- known-answer internal query success rate
- canonical page 기반 grounded answer 비율
- citation/provenance coverage
- decision/experiment를 찾는 median time
- stale knowledge detection rate

### Content health 지표
- broken-link count
- schema lint failure rate
- orphan node count
- source ref가 없는 canonical page 수
- source change에서 rendered refresh까지 걸리는 시간

### Operational 지표
- source type별 ingest time
- incremental update time
- index rebuild time
- source/index/render layer 전체 storage footprint

---

## 18. Open Questions

- 초기에 schema를 얼마나 엄격하게 둘 것인가?
- `claim`을 MVP부터 일급 객체로 둘 것인가, 이후로 미룰 것인가?
- Andrej/Boris/neutral voice를 얼마나 분리할 것인가?
- discussion이 언제 decision candidate를 자동 생성해야 하는가?
- retrieval은 evidence 요청이 없으면 canonical page만 우선해야 하는가?
- conflicting source는 어떻게 ranking할 것인가?
- source type별 최적 chunking strategy는 무엇인가?
- private source citation은 public-safe rendered page에 어떻게 노출할 것인가?
- 첫 구현에서 file + manifest + SQLite면 충분한가?
- Learn/Lab/Track은 별도 navigation이어야 하는가, 아니면 하나의 graph 위 필터 뷰인가?

---

## 19. 권장 초기 구현 순서

1. schema, ID, lint rule 확정
2. source registry와 hashing/manifest 구축
3. canonical markdown parsing, linking, page template 구현
4. basic retrieval 추가: keyword search, metadata filter, node expansion
5. provenance, backlink, freshness warning 추가
6. progress / timeline tracking 추가
7. semantic retrieval과 candidate synthesis 추가

---

## 20. 첫 번째 의미 있는 버전의 수용 기준

Loreforge가 다음을 할 수 있으면 첫 의미 있는 마일스톤에 도달한 것입니다.

- markdown content에서 coherent한 Learn / Lab / Track view를 렌더링한다.
- 핵심 node type을 validated metadata로 표현한다.
- local/private directory의 raw source를 ingest하고 등록한다.
- canonical page를 source evidence와 연결한다.
- conceptual query와 project-memory query 모두에 대해 relevant canonical page와 supporting artifact를 retrieval한다.
- source 변경 시 stale/freshness warning을 보여준다.
- 교육 페이지에 대한 learner progress를 추적한다.
- project timeline 안에서 decision, discussion, experiment를 추적한다.
- 단순 file dump가 아니라 agent에게 신뢰 가능한 context substrate 역할을 한다.

---

## 21. 요약

Loreforge는 다음을 결합한 **private-source-friendly, rendered-first knowledge platform**이어야 합니다.

- 사람을 위한 pedagogical LLM wiki
- 에이전트를 위한 durable memory + retrieval substrate
- concept, decision, experiment, discussion, artifact의 typed graph

이 시스템의 차별점은 문서를 저장하는 것 자체가 아니라, raw material을 **canonical하고 linked되며 provenance-backed된 knowledge**로 바꾸고, 이를 세 가지 surface로 보여주는 것입니다.

- **Learn** — 이해를 위한 뷰
- **Lab** — 기술 탐구를 위한 뷰
- **Track** — 히스토리와 진행 상태를 위한 뷰

잘 구현되면 Loreforge는 LLM/infra 지식을 배우는 study system이자, ongoing AI work를 위한 operational memory system이 됩니다.
