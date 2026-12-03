---
title: 에이전트 프로토콜
summary: 에이전트에 도구를 붙이는 MCP와 에이전트끼리 일을 맡기는 A2A, 둘의 역할 구분과 언제 무엇을 쓰나
order: 40
updated: 2026-12-03
---

> 에이전트는 팀·프레임워크·클라우드마다 따로 만들어져 기본적으로 섬처럼 떨어져 있다. 공통 프로토콜이 있으면 연결이 매번 새로 짜는 개발 작업에서 설정 작업이 된다. **MCP는 에이전트 안쪽(도구·데이터), A2A는 에이전트 사이**를 맡는다.

## 핵심 정리

- **MCP**(Model Context Protocol): AI 앱을 외부 도구·데이터에 연결하는 개방형 표준. Host·Client·Server 구조, JSON-RPC ([MCP](/notes/agent-protocols/mcp))
- **A2A**(Agent2Agent): 자기 추론과 소유자를 가진 다른 에이전트에게 일을 맡기는 개방형 표준. Agent Card와 Task 수명주기 ([A2A](/notes/agent-protocols/a2a))
- **고르는 기준**: 능력(함수, 데이터 저장소)을 주면 MCP, 다른 에이전트에게 위임하면 A2A
- **둘 다 신뢰 경계다**: 상대가 돌려주는 결과는 신뢰할 수 없는 입력으로 다룬다 ([프롬프트 인젝션 방어](/notes/agent-security/injection-defense))

## 언제 쓰나

| 상황 | 고를 것 | 이유 |
|------|---------|------|
| 에이전트가 사내 DB나 SaaS API를 조회·수정해야 한다 | MCP 서버 | 도구를 한 번 만들면 MCP를 아는 모든 에이전트가 쓴다 |
| 다른 팀이 다른 프레임워크로 만든 에이전트를 내 오케스트레이터에 묶는다 | A2A | 카드 URL 하나로 연결되고 상대 구현을 몰라도 된다 |
| 상대가 오래 걸리거나 중간에 사람 입력·인증이 필요하다 | A2A Task | 상태를 추적하고 중단 후 재개할 수 있다 |

## 공식 문서

- [MCP Specification (2025-11-25)](https://modelcontextprotocol.io/specification/2025-11-25) — 구조, 기능, 전송, 인증
- [A2A Protocol Specification](https://a2a-protocol.org/latest/specification/) — Agent Card, Task, 연산, 바인딩 (최신 v1.0.0, 2026-12 기준)
- [a2aproject/A2A](https://github.com/a2aproject/A2A) — A2A 저장소와 SDK 안내
