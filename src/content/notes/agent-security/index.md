---
title: 에이전트 보안
summary: 에이전트가 누구를 위해 무엇을 하는지 증명하고, 신뢰할 수 없는 입력에 조종당해도 피해가 번지지 않게 하는 원칙
order: 50
updated: 2026-12-03
---

> 에이전트는 권한이 넓은데, 공격자가 영향을 줄 수 있는 입력(문서, 이슈, 도구 결과)대로 움직인다. 그래서 권한 있는 프로그램이 속아서 권한을 오용하는 **confused deputy**가 되기 쉽다. 막는 것은 모델의 판단이 아니라 **신원과 권한 설계, 그리고 결정적 통제**다.

## 핵심 정리

- **Zero Trust**: 네트워크 위치를 신뢰의 근거로 삼지 않고 요청마다 최소 권한으로 판단한다. 판단하는 곳(PDP)과 집행하는 곳(PEP)을 나눈다 ([NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final))
- **lethal trifecta**: 비공개 데이터 접근 + 신뢰할 수 없는 콘텐츠 + 외부로 보내는 길이 한 에이전트에 모이면 데이터가 샌다 ([The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/))
- **자기 권한 vs 위임**: 에이전트가 자기로서 일하는지, 사용자 대신 일하는지 명시하고 그에 맞는 토큰을 준다 ([위임 신원](/notes/agent-security/delegated-identity))
- **모델은 보안 경계가 아니다**: 프롬프트 검사는 추가 그물이고, 보장은 IAM·행 수준 보안 같은 결정적 통제가 진다
- **심층 방어**: 입구(입력 격리), 루프(결정적 hook), 환경(샌드박스) 세 겹으로 막는다 ([프롬프트 인젝션 방어](/notes/agent-security/injection-defense))

## 언제 쓰나

| 상황 | 볼 것 |
|------|-------|
| 한 에이전트가 여러 사용자의 데이터를 다룬다 | 위임 토큰으로 사용자 권한을 데이터 소스까지 내리기 |
| 에이전트가 다른 에이전트·도구를 여러 홉 거쳐 부른다 | 홉마다 audience가 좁은 새 토큰, passthrough 금지 |
| 에이전트가 웹·이슈·파일 같은 외부 콘텐츠를 읽고 쓰기 도구도 가진다 | trifecta 끊기, 심층 방어 |

## 공식 문서

- [NIST SP 800-207 Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — Zero Trust 원칙과 구성요소 (2020)
- [RFC 8693 OAuth 2.0 Token Exchange](https://datatracker.ietf.org/doc/html/rfc8693) — 위임·가장, `act` claim
- [SPIFFE ID](https://spiffe.io/docs/latest/spiffe-specs/spiffe-id/) — 워크로드 신원 표준
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/) — 프롬프트 인젝션(LLM01), 민감정보 노출(LLM02), 과도한 행위 주체성(LLM03)
- [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) — 참고. 세 요소가 모일 때의 위험 (2025-06)
