---
title: 에이전트 운영
summary: 데모에서 통과한 에이전트가 운영에서 조용히 깨지거나 비용이 폭발하지 않게, 평가로 지키고 비용을 재며 줄이는 방법
order: 70
updated: 2026-12-03
---

> 데모에서 통과하고 지표가 모두 초록이어도 운영에서는 조용히 깨진다. 운영의 핵심은 **테스트를 먼저 만들고 운영 실패로 평가를 다시 채우는 루프**, 그리고 **질문당 비용을 재며 품질 하한 안에서 줄이는 것**이다.

## 핵심 정리

- **행동 계약부터**: 에이전트를 만들기 전에 일과 규칙을 적고 거기서 정상·정책·공격 테스트를 뽑는다 ([eval 주도 운영](/notes/agent-operations/eval-driven-operations))
- **하드 체크와 LLM 심사를 나눈다**: 불변식(환불 ≤ 청구액)과 순서(조회 후 환불)는 코드로, 톤·근거성은 LLM 심사로
- **연쇄 장애를 끊는다**: 느린 의존성 → 모델의 재시도 → 비용 폭발. circuit breaker와 폴백으로 끊는다 ([Circuit Breaker](https://martinfowler.com/bliki/CircuitBreaker.html))
- **질문당 비용을 잰다**: 호출마다 입력·캐시·추론·출력 토큰을 기록하고, 해결된 과제당 비용으로 본다 ([비용 최적화](/notes/agent-operations/cost-optimization))
- **추적은 처음부터**: 에이전트·도구 호출을 trace로 남겨야 검사·비용·감사를 한곳에 붙일 수 있다 ([W3C Trace Context](https://www.w3.org/TR/trace-context/))

## 언제 쓰나

| 상황 | 볼 것 |
|------|-------|
| 평가할 데이터가 없어 시작을 못 한다 | 행동 계약에서 케이스 생성 |
| 평가 세트가 금방 낡는다 | 운영 실패를 군집으로 묶어 케이스로 되돌리기 |
| 트래픽이 조금 늘었는데 비용이 크게 뛴다 | 재시도 상한, circuit breaker, 세션별 예산 |
| 비용을 줄이라는데 품질이 걱정된다 | 레버마다 품질 점수로 하한 확인 |

## 공식 문서

- [CircuitBreaker](https://martinfowler.com/bliki/CircuitBreaker.html) — 참고. 실패가 쌓이면 호출을 끊는 패턴
- [W3C Trace Context](https://www.w3.org/TR/trace-context/) — 서비스 사이에 trace를 잇는 헤더 표준
- [OpenTelemetry GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai) — 에이전트·도구 span 규약 저장소
