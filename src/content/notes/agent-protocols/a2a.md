---
title: A2A
summary: Agent Card로 상대를 찾고 Task 수명주기로 비동기 위임·사람 입력·인증을 다루는 에이전트 간 프로토콜
group: 핵심 개념
order: 20
updated: 2026-12-03
---

> A2A는 에이전트끼리 일을 맡기는 개방형 표준이다. 상대의 프레임워크·클라우드를 몰라도 **Agent Card** 하나로 연결하고, 함수 호출처럼 결과를 기다리는 대신 **Task를 열고 상태를 따라간다**.

## 무엇인가

- Linux Foundation 산하 프로젝트다. 2026-08에 Agentic AI Foundation(AAIF) 프로젝트가 됐다. 최신 spec은 v1.0.0이다(2026-12 기준).
- **Agent Card**: `https://{도메인}/.well-known/agent-card.json`에 두는 자기 소개 JSON. 이름·설명·버전, 할 수 있는 일(skills), 기능(streaming, push), 접속 방식(interfaces), 받는 인증 방식(securitySchemes)을 적는다.
- **바인딩**: JSON-RPC, gRPC, HTTP+JSON/REST. 카드에 여러 개를 적을 수 있다.

## Message와 Task

- **Message**: 한 턴의 대화(role, parts = text·file·data)
- **Task**: 서버가 id를 주는 상태 있는 일. 결과물(artifacts)과 이력을 가진다.

| 상태 | 뜻 |
|------|----|
| submitted → working | 접수, 진행 중 |
| completed / failed / canceled / rejected | 끝남 |
| input-required | 사람 입력을 기다리며 멈춤 → 받으면 재개 |
| auth-required | 자격증명을 기다리며 멈춤 → 받으면 재개 |

멈췄다가 재개하는 상태가 있어서 사람 개입(HITL)과 필요할 때만 받는 인증이 프로토콜 기능이 된다. spec의 enum 이름은 `TASK_STATE_INPUT_REQUIRED`처럼 대문자 접두사를 쓴다.

## 결과 받는 법

| 방식 | 연산 |
|------|------|
| 조회(poll) | `GetTask`, `ListTasks` |
| 스트리밍(SSE) | `SendStreamingMessage`, 끊기면 `SubscribeToTask` |
| 푸시(webhook) | push notification 설정 후 서버가 POST |

webhook을 받을 때는 URL을 검증하고(SSRF 방지), 보낸 쪽을 검증하고, 재전송을 막는다.

## 주의할 점

- **신원은 메시지 본문이 아니라 프로토콜 계층(HTTP 헤더 등)으로** 보낸다. 카드는 어떤 인증 방식을 받는지만 알려 준다.
- **컨텍스트는 최소로 공유한다**: 대화 묶음 id와 참고할 task id만 넘기고 내 쪽 전체 이력은 넘기지 않는다.
- **버전이 섞여 있다**: 배포된 제품 중에는 아직 0.3 방식(`message/send` 같은 이름)을 쓰는 곳이 있다. 카드에 인터페이스별 `protocolVersion`을 적어 맞춘다.

## 공식 문서

- [A2A Protocol Specification](https://a2a-protocol.org/latest/specification/) — Agent Card, Task 상태, 연산, 바인딩
- [A new chapter for A2A: joining the Agentic AI Foundation](https://a2a-protocol.org/latest/blog/2026/08/27/a-new-chapter-for-a2a-joining-the-agentic-ai-foundation/) — 거버넌스 변경 (2026-08)
- [a2aproject/A2A](https://github.com/a2aproject/A2A) — 저장소, SDK, 샘플
