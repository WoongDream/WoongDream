---
title: 위임 신원
summary: 에이전트가 자기 권한인지 사용자 대신인지 명시하고, 홉마다 audience·scope가 좁은 단기 토큰으로 바꿔 쓰는 방법
group: 핵심 개념
order: 10
updated: 2026-12-03
---

> 에이전트에게 오래 가는 키나 사용자의 넓은 토큰을 쥐여 주지 않는다. **토큰 교환**(RFC 8693)으로 대상 하나, 범위 하나, 몇 분짜리 토큰을 그때그때 받고, 토큰에 **누구를 위해(sub)와 누가 행동하는지(act)**를 함께 적는다.

## 두 모드

| 모드 | 예 | 줄 것 |
|------|----|------|
| 자기 권한 (workload identity) | 자기 데이터셋을 읽는 야간 배치 에이전트 | 그 데이터에만 최소 권한 |
| 사용자 대신 (on-behalf-of, 위임) | Alice가 요청해서 Alice 데이터를 읽는 비서 | Alice 권한 안에서 범위가 좁은 단기 토큰 |

- 에이전트 자신의 신원은 공유 비밀번호가 아니라 검증 가능한 워크로드 신원으로 준다. 예: SPIFFE ID(신원 URI) + SVID(짧게 사는 X.509 인증서나 JWT).
- 다른 클라우드나 온프레미스로 넘어갈 때 오래 가는 키를 복사하지 말고, 상대 쪽 토큰을 단기 토큰으로 바꾸는 연합(federation)을 쓴다.

## 토큰 교환과 act claim

```json
{
  "sub": "user:alice@example.com",                        // 누구를 위해
  "act": { "sub": "spiffe://example.com/agent/assistant" },// 누가 행동
  "aud": "https://fraud-check.example.com",               // 어디서 쓸 수 있나
  "scope": "fraud.check",                                 // 무엇을
  "exp": 1893455760                                       // 짧게
}
```

- **위임**: `sub`와 `act`를 둘 다 적는다. 하위 서비스가 "비서가 Alice를 위해"라고 알 수 있어 감사와 에이전트별 정책이 된다.
- **가장**(impersonation): `act` 없이 사용자만 적는다. Alice가 직접 한 것처럼 보여 에이전트가 개입한 흔적이 사라진다. 오래된 시스템 때문에 어쩔 수 없을 때만 쓴다.

## 안전한 토큰의 네 조건

1. **짧게 산다**
2. **위임이다** — 행위자가 보인다
3. **소유자에 묶인다** — 훔쳐도 못 쓰게(DPoP, mTLS)
4. **audience 하나, scope는 좁게** — scope를 좁히는 것이 피해 범위를 줄이는 가장 효과적인 통제다

체인을 따라 넘길 때는 받은 토큰을 그대로 넘기지 않고(passthrough 금지), 다음 홉용 토큰을 새로 받는다. 토큰은 메시지 본문이 아니라 HTTP 헤더로 보낸다.

## 인가는 두 층

- **홉 수준**: "이 에이전트가 저 도구를 불러도 되나" → 게이트웨이 같은 공유 집행 지점
- **데이터 수준**: "이 사용자가 이 행을 봐도 되나" → 게이트웨이는 쿼리 안을 못 본다. 데이터 소스가 **행위 사용자의 권한으로** 판단한다(행·열 수준 보안)

한 서비스 계정으로 모든 고객 데이터를 읽는 에이전트는, 프롬프트 인젝션 한 번이면 다른 고객 데이터를 내준다. 위임 토큰으로 조회하면 거부하는 것은 모델이 아니라 데이터베이스다.

## 설계 체크리스트

- 권한 모드(자기 / 위임)가 명시적인가
- 에이전트마다 검증 가능한 신원이 있고, 공유 키가 아닌가
- 오래 가는 키를 설계에서 뺐나
- 중요한 토큰은 소유자에 묶이고 audience가 고정됐나
- 토큰과 리소스 양쪽에서 최소 권한인가
- 헤더로 넘기고, passthrough하지 않나
- 사용자 권한이 데이터 소스까지 닿나
- 모든 요청에 집행 지점, 감사 기록, 빠른 회수가 있나

## 주의할 점

- 여러 홉에 걸친 문맥 전달용 **Transaction Tokens**는 아직 IETF 초안이다(2026-12 기준). 그 위에 짓지 않는다.

## 공식 문서

- [RFC 8693 OAuth 2.0 Token Exchange](https://datatracker.ietf.org/doc/html/rfc8693) — 위임과 가장, `act` claim
- [RFC 9449 DPoP](https://datatracker.ietf.org/doc/html/rfc9449) — 토큰을 소유자에 묶기
- [SPIFFE ID](https://spiffe.io/docs/latest/spiffe-specs/spiffe-id/) — 신원 URI와 SVID
- [Trust Domain and Bundle](https://spiffe.io/docs/latest/spiffe-specs/spiffe_trust_domain_and_bundle/) — trust domain
- [MCP Authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization) — MCP의 audience 검증과 passthrough 금지
- [Transaction Tokens (draft)](https://datatracker.ietf.org/doc/draft-ietf-oauth-transaction-tokens/) — 다중 홉 문맥 전달 초안
