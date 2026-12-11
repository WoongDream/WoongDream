---
title: 코딩 에이전트
summary: 몇 시간짜리 과제와 수많은 도구 호출을 다루는 코딩 에이전트의 하네스 설계, 검증, 평가 원칙
order: 60
updated: 2026-12-03
---

> 같은 모델도 하네스(harness, 모델을 둘러싼 루프·도구·컨텍스트·검증)에 따라 성능이 크게 달라진다. 코딩 에이전트는 결과를 컴파일러와 테스트로 객관적으로 잴 수 있어서, 상태 격리·결정적 hook·외부 검증·컨텍스트 관리 같은 범용 에이전트 설계 패턴이 먼저 다듬어지는 곳이다.

## 핵심 정리

- **하네스가 변수다**: 모델을 바꾸기 전에 도구·지시·검증을 고친다 ([하네스 설계](/notes/coding-agents/harness-design))
- **컨텍스트는 썩는 자원이다**: 많이 넣는다고 나아지지 않는다(context rot). prefix 캐시를 지키며 압축한다 ([Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents))
- **도구는 적고 날카롭게**: 도구 설명과 응답도 프롬프트다 ([Writing effective tools for AI agents](https://www.anthropic.com/research/writing-tools-for-agents))
- **검증은 모델 밖에서**: 테스트·타입 체커·린터가 판정하고, 에이전트가 테스트를 고치지 못하게 한다 ([검증과 평가](/notes/coding-agents/verification))
- **한 축만 바꿔 평가한다**: 모델 비교는 하네스 고정, 하네스 비교는 모델 고정
- **보안은 세 겹**: [프롬프트 인젝션 방어](/notes/agent-security/injection-defense)

## 언제 쓰나

| 상황 | 볼 것 |
|------|-------|
| 에이전트가 첫 시도로 끝내거나 검증 없이 "완료"한다 | 실행 도구, 종료 조건, 외부 검증기 |
| 긴 작업에서 지시를 잊고 같은 행동을 반복한다 | 압축 단계, 창 밖 메모리, 세션 나누기 |
| 도구를 잘못 고르거나 같은 호출을 반복한다 | 도구 수 줄이기, 설명·응답 다듬기 |

## 공식 문서

- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) — context rot, 압축, 시스템 프롬프트의 고도, 창 밖 메모리 (2025-09)
- [Writing effective tools for AI agents](https://www.anthropic.com/research/writing-tools-for-agents) — 도구 설계와 평가 (2025-09)
- [Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) — 여러 세션에 걸친 긴 작업 (2025-11)
- [AGENTS.md](https://agents.md/) — 에이전트용 README 형식
- [Terminal-Bench](https://www.tbench.ai/) — 터미널 과제 벤치마크
