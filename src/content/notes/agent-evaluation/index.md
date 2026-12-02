---
title: 에이전트 평가
summary: 에이전트 응답의 주관적 품질을 LLM-as-a-Judge로 평가하고, 그 심사를 사람 판단과 일치도 지표로 검증하는 방법
order: 30
updated: 2026-12-02
---

> 정답이 하나로 정해지지 않는 에이전트 응답(톤, 완결성, 정보 구성 등)은 **LLM-as-a-Judge**(LLM 심사)로 빠르게 채점할 수 있다. 다만 심사 모델도 하나의 평가자일 뿐이므로, **사람 판단과 얼마나 일치하는지 재야** 그 점수를 믿을 수 있다.

## 핵심 정리

- **LLM-as-a-Judge**: LLM이 기준(rubric)에 따라 다른 모델의 출력을 채점하는 방식. judge model, LLM judge, autorater라고도 부른다 ([Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685))
- **코드로 채점할 수 있으면 코드가 먼저다**: 정답이 정해진 평가는 코드 채점이 빠르고 정확하다. LLM 심사는 미묘한 판단이 필요한 곳에 쓴다 ([Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests))
- **pointwise로 시작한다**: 응답 하나에 척도 점수를 주는 방식이 해석과 검증이 쉽다. A/B 비교(pairwise)는 나중에 ([LLM-as-a-Judge 설계](/notes/agent-evaluation/llm-as-a-judge))
- **rubric은 어렵고 일관되게**: 모두 만점이면 신호가 없다. 도메인 전문가(SME)들이 각자 채점해 결과가 일치할 때까지 다듬는다
- **일치도는 kappa·alpha로 잰다**: %일치율과 상관계수는 신뢰도를 부풀린다 ([일치도 측정과 신뢰도 검증](/notes/agent-evaluation/measuring-agreement))
- **사람 라벨이 없으면 반복 채점**: 같은 입력을 여러 번 채점해 흔들리는 기준부터 버린다. 단, 일관되게 틀릴 수도 있다

## 언제 쓰나

| 상황 | 고를 것 | 이유 |
|------|---------|------|
| 정답이 정해진 출력(분류, 추출, 형식 검사) | 코드 채점 | 빠르고 정확하며 비용이 없다 |
| 프로토타입, 사람이 결과를 늘 확인하는 도구 | 기본 rubric + LLM 심사로 빠르게 반복 | 정밀함보다 개선 속도가 중요하다 |
| 사람 검토 없이 자동으로 나가는 고위험 출력 | SME로 rubric 보정 → 일치도 검증 → 기준선 측정 후 개선 | 심사가 틀리면 잘못된 방향으로 최적화한다 |

## 공식 문서

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) — Anthropic. 코드·사람·LLM 채점 비교, LLM 채점 팁(명확한 rubric, 점수 전 추론, 정해진 출력 형식)
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) — LLM 심사의 위치·장황함·자기 선호 편향과 사람 선호와의 일치도를 다룬 논문 (2023)
- [Krippendorff's alpha](https://en.wikipedia.org/wiki/Krippendorff%27s_alpha) — 참고. 일치도 지표 정의와 해석 기준
