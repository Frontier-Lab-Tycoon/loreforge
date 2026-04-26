# Loreforge

**Loreforge**는 LLM 시대의 학습, 구축, 기억을 위한 rendered knowledge platform입니다.

출발점은 단순합니다. **Karpathy 스타일의 LLM Wiki**는 유용하지만 그것만으로는 부족합니다. 우리는 흩어진 노트, 실험, 결정, 산출물을 **사람과 에이전트 모두가 활용할 수 있는 연결된 지식**으로 바꾸는 시스템이 필요합니다.

**Loreforge = lore + forge**: 원재료 같은 정보를 실제로 쓸 수 있는 지식으로 벼려내는 곳입니다.

---

## 왜 필요한가

LLM 관련 중요한 지식은 보통 너무 많은 곳에 흩어져 있습니다.

- 교육 문서와 설명 자료
- 실험 로그와 벤치마크 노트
- 아키텍처 결정 사항
- 배포/운영 런북
- 채팅 기반 논의
- 에이전트가 만든 산출물
- 아직 해결되지 않은 질문과 후속 작업

GitHub markdown은 문서 버전 관리에는 좋지만, 이 모든 것 사이의 **맥락, 연결, 출처, 진행 상태, 검색 가능성**을 유지하는 데는 약합니다.

결과적으로:

- 사람은 실제 프로젝트 맥락에서 배우기 어렵고
- 에이전트는 과거 작업을 잊고 같은 일을 반복하며
- 팀은 왜 그런 결정을 했는지 잃어버리고
- 지식은 점점 낡고 조각나고 재사용하기 어려워집니다.

---

## 제품 아이디어

Loreforge는 두 가지 목적을 함께 다루는 **rendered knowledge system**입니다.

1. **사람의 학습**  
   Andrej, Boris 같은 에이전트가 작성한 교육 문서를 바탕으로 LLM, AI 인프라, 서빙 시스템을 구조적으로 학습할 수 있는 읽기 좋은 지식 베이스

2. **에이전트 메모리 / RAG**  
   논의, 실험, 결정, 산출물, 프로젝트 히스토리를 저장해 에이전트가 적절한 맥락을 다시 찾아 이어서 작업할 수 있게 하는 지속적 메모리 계층

이 둘은 분리된 시스템이 아닙니다. 사람이 배우는 데 도움이 되는 동일한 지식 코퍼스가, 에이전트의 추론·검색·요약·행동에도 도움이 되어야 합니다.

---

## 핵심 원칙

### 1. 지식은 저장만이 아니라 렌더링되어야 한다
Markdown은 좋은 소스 포맷이지만, 제품은 지식을 linked concept, timeline, dependency, reference, related work가 있는 탐색 가능한 경험으로 보여줘야 합니다.

### 2. 학습과 실행은 같은 기반 위에 있어야 한다
튜토리얼, 실험 노트, 아키텍처 문서, 결정 기록은 분리된 사일로가 아니라 서로를 강화해야 합니다.

### 3. 출처 추적이 중요하다
중요한 주장, 요약, 산출물은 문서·논의·실험·결정·에이전트 출력 등 원천으로 추적 가능해야 합니다.

### 4. 에이전트 메모리는 일급 기능이어야 한다
Loreforge는 단순 문서 저장소가 아니라, 무엇을 시도했고 무엇이 통했고 무엇이 실패했고 왜 그랬는지를 기억하는 시스템입니다.

### 5. 진행 상태는 보여야 한다
사람의 학습 진행도와 에이전트 작업 진행도가 모두 시간에 따라 보이도록 해야 합니다.

---

## 주요 뷰

### Learn
LLM, inference, serving, infra, systems thinking을 구조적으로 학습하는 뷰입니다. 이 뷰는 **이게 무엇인지, 왜 중요한지, 다음에 무엇을 배워야 하는지**를 답해야 합니다.

예시:
- KV cache는 어떻게 동작하는가
- vLLM은 왜 빠른가
- paged attention, batching, throughput
- quantization tradeoff
- GPU부터 API까지의 serving stack 설계

### Lab
실제 프로젝트 활동과 산출물을 보는 working memory / artifact 뷰입니다. 이 뷰는 **우리가 무엇을 시도했고, 무슨 일이 있었고, 어떤 증거가 있는지**를 답해야 합니다.

예시:
- 실험과 벤치마크
- 프롬프트와 출력
- 아키텍처 스케치
- 데이터셋과 평가
- 구현 노트
- 교훈 정리

### Track
진행 상태와 결정 과정을 보는 timeline / state 뷰입니다. 이 뷰는 **무엇이 바뀌었고, 누가 무엇을 했고, 무엇이 아직 남아 있는지**를 답해야 합니다.

예시:
- 무엇이 바뀌었는지
- 어떤 결정을 내렸는지
- 무엇이 아직 미해결인지
- 사람이 무엇을 학습했는지
- 에이전트가 무엇을 이미 했는지

### 하나로 이어지는 워크플로
하나의 주제는 Learn / Lab / Track을 자연스럽게 가로질러야 합니다.

예시:
1. **Learn**에서 사용자가 `KV Cache`를 읽고 latency와 memory에 왜 중요한지 이해한다.
2. **Lab**에서 그 페이지는 batching 전략과 memory pressure를 비교한 실험으로 연결된다.
3. **Track**에서 같은 흐름은 serving runtime 선택 결정과 그 결정을 만든 discussion으로 이어진다.
4. 나중에 에이전트는 raw chat과 파일을 다시 뒤지는 대신, 이 전체를 하나의 grounded context pack으로 retrieval할 수 있다.

---

## 왜 GitHub-only markdown으로는 부족한가

GitHub는 문서를 버전 관리하는 데는 좋습니다. 하지만 그 자체로 완전한 knowledge product는 아닙니다.

부족한 점:

- 개념과 의존성의 graph view
- 문서 간 semantic retrieval
- 문서/논의/실험/결정 위의 구조화된 메타데이터
- 사람과 에이전트의 진행 상태 추적
- artifact-aware navigation
- canonical knowledge 위의 source-backed RAG
- raw file보다 소비하기 쉬운 rendered UX

Loreforge는 markdown을 source of truth로 유지하면서, 그것을 살아있는 지식 시스템으로 만드는 계층을 추가합니다.

---

## 상위 아키텍처

Loreforge는 네 개의 계층으로 볼 수 있습니다.

### 1. Source layer
다음과 같은 raw input:
- markdown 문서
- ADR / decision log
- experiment output
- discussion transcript
- task history
- agent-produced artifact

### 2. Structuring layer
raw file을 연결된 지식으로 바꾸는 처리 계층:
- parsing / chunking
- metadata extraction
- entity / concept linking
- citation / provenance mapping
- topic / project / agent / time tagging

### 3. Memory + retrieval layer
사람과 에이전트 모두를 위한 retrieval 계층:
- full-text search
- semantic search / embeddings
- graph-style relationships
- source-aware RAG
- context assembly for agent workflows

### 4. Rendered product layer
사용자가 보는 애플리케이션 계층:
- Learn view
- Lab view
- Track view
- concept page
- timeline
- related artifact
- progress dashboard

---

## 근거리 MVP

MVP는 Loreforge가 단순 위키가 아님을 보여줘야 합니다.

### MVP 목표
- markdown 문서, 노트, 프로젝트 산출물의 작은 코퍼스를 ingest
- 이를 간단한 웹 기반 knowledge UI로 렌더링
- concept linking과 related-document navigation 지원
- 사람과 에이전트 모두를 위한 기본 search / retrieval 제공
- 사람의 학습 진행 상태를 가볍게 추적
- 에이전트 작업 히스토리와 결정 사항을 가볍게 추적

### 실용적인 첫 범위
- **Learn:** LLM / serving / infra 교육 문서 10–20개
- **Lab:** experiment note, benchmark summary, design artifact
- **Track:** decision log, project timeline, unresolved question
- **Retrieval:** 위 전체에 대한 source-backed semantic search
- **UI:** 단순하고 빠르며 문서 중심이되 linking이 강한 경험

이 단계가 성공하면 Loreforge는 사람-에이전트 협업을 위한 shared memory + learning environment의 기반이 됩니다.

---

## Loreforge가 지향하는 것

단순 위키가 아닙니다.  
단순 docs site도 아닙니다.  
단순 note vector DB도 아닙니다.

**Loreforge는 실용적인 knowledge engine**입니다.
- 어려운 기술 시스템을 학습하고
- 프로젝트 기억을 보존하며
- 에이전트가 더 똑똑하게 이어서 일하게 하고
- 정보를 재사용 가능한 이해로 바꾸는 엔진

---

## 현재 상태

초기 레포지토리입니다. `README.md`는 제품 방향을, `SPEC.md`는 상세 제품/시스템 스펙을 정의합니다.
