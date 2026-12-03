---
title: MCP
summary: Host·Client·Server 구조와 Tools·Resources·Prompts 기능, 전송 방식, 그리고 토큰을 넘겨주지 않는 인증 규칙
group: 핵심 개념
order: 10
updated: 2026-12-03
---

> MCP는 AI 앱이 외부 도구와 데이터에 붙는 표준 포트다. MCP 서버는 **외부 신뢰 경계**이므로, 도구 결과뿐 아니라 서버가 알려 주는 **도구 설명도** 신뢰할 수 없는 입력으로 다룬다.

## 무엇인가

- JSON-RPC 2.0 위에서 상태를 유지하는 연결이다. 연결할 때 서로 지원하는 기능을 협상한다. 설계는 Language Server Protocol에서 영감을 받았다.
- **Host**: 사용자가 쓰는 AI 앱
- **Client**: Host 안에 있고, 서버 하나와 1:1로 연결된다
- **Server**: 기능을 노출한다

| 방향 | 기능 |
|------|------|
| 서버 → 클라이언트 | Tools(모델이 부르는 함수), Resources(앱이 읽는 데이터·컨텍스트), Prompts(템플릿 워크플로) |
| 클라이언트 → 서버 | Sampling, Roots, Elicitation |

## 전송

| 전송 | 용도 |
|------|------|
| stdio | 로컬 하위 프로세스로 띄우는 서버 |
| Streamable HTTP | 원격 서버. 현재 표준 |
| HTTP+SSE | 2024-11-05 버전의 방식. Streamable HTTP로 대체됐다 |

## 인증 규칙

원격 MCP 서버는 OAuth로 보호한다. 핵심 규칙 둘:

- **Audience 고정**: 서버는 자기 앞으로 발급된 토큰만 받는다. 도구 A용 토큰이 도구 B에서 통하면 안 된다.
- **Passthrough 금지**: spec 원문 "The MCP server MUST NOT pass through the token it received from the MCP client." 하위 서비스가 필요하면 그 서비스용 토큰을 새로 받는다.

받은 토큰을 그대로 넘기면 하위 서비스가 누가 요청했는지 구분하지 못한다. 권한 있는 프로그램이 약한 쪽에 속아 권한을 오용하는 confused deputy가 이렇게 생긴다 ([위임 신원](/notes/agent-security/delegated-identity)).

## 주의할 점

- **도구는 적게 노출한다**: 필요한 읽기 도구만 남기면 안전(쓰기 불가), 속도(도구 설명이 짧아짐), 도구 선택 정확도가 모두 좋아진다. 대부분의 클라이언트·프레임워크에 도구 필터가 있다.
- **도구 설명도 프롬프트에 들어간다**: 악성 서버의 도구 설명이 시스템 프롬프트에 섞여 들어갈 수 있다. 신뢰하는 서버만 연결한다.

## 공식 문서

- [Specification overview](https://modelcontextprotocol.io/specification/2025-11-25) — Host·Client·Server, 서버·클라이언트 기능
- [Transports](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) — stdio, Streamable HTTP
- [Authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization) — audience 검증, token passthrough 금지
- [Security Best Practices](https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices) — confused deputy, 토큰 처리
