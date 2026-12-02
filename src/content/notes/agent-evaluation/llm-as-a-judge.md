---
title: LLM-as-a-Judge 설계
summary: pointwise와 pairwise 중 무엇으로 시작할지, 심사 프롬프트를 어떻게 구성할지, rubric을 어떻게 다듬을지
group: 핵심 개념
order: 10
updated: 2026-12-02
---

> 척도 점수(pointwise)로 시작하고, 심사 프롬프트에 **척도 단계마다 정의**와 **점수 전 추론**을 넣고, rubric은 사람끼리도 같은 점수가 나올 때까지 다듬는다.

## pointwise와 pairwise

| | pointwise (척도, 예: 1–5) | pairwise (A vs B) |
|---|---|---|
| 결과 | 절대 점수. 해석하기 쉽다 | 승률뿐이다 |
| 시작 | 응답 하나만 있으면 된다 | 비교할 기준 응답이 필요하다 |
| 버전 비교 | 항목별로 좋아졌는지 나빠졌는지 보인다 | 승률이 올라도 일부 항목의 퇴보가 가려질 수 있다 |
| 정의할 것 | 기준과 척도 단계마다 정의 | "더 나은 것"의 정의 하나 |
| 작은 개선 | 잡기 어렵다 | 작지만 꾸준한 개선을 잘 잡는다 |
| 일치도 측정 | 쉽다 | 어렵다 |

제품을 만들 때는 pointwise로 시작해 항목별 품질을 보고, 미세한 차이를 가려야 할 때 pairwise를 더한다. pairwise는 먼저 나온 답을 고르는 **위치 편향**이 알려져 있으므로 순서를 바꿔 두 번 채점한다 ([Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685)).

## 심사 프롬프트 구성

1. **역할**: "You are an evaluator…"
2. **평가 단계**: 사람이 실제로 채점하는 순서에 가깝게, 기준에 맞춰 구체적으로
3. **기준**: 정의와 함께, 척도 단계마다 서로 겹치지 않는 설명
4. **출력 형식**: 점수보다 이유를 먼저 쓰게 한다. "왜 4점이 아니라 3점인지"처럼 이웃한 단계와 비교하게 하면 더 좋다
5. **few-shot 예시**: 이유가 달린 채점 예시. 특히 점수 경계에 걸친 사례
6. **채점할 입력과 응답**

프롬프트 하나에 기준을 여럿 넣기보다 **기준 하나에 프롬프트 하나**가 안정적이다. Anthropic도 명확한 rubric, 점수 전 추론, 정해진 출력(1–5점, correct/incorrect)을 권한다 ([Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)).

## rubric 다듬기

- **모두가 만점이면 신호가 없다**: 모든 응답이 같은 점수를 받는 기준은 좋고 나쁨을 가르지 못한다. 실제 품질 차이가 드러날 만큼 어렵게 쓴다.
- **좋은 rubric은 일관된 rubric이다**: 사람이든 LLM이든 같은 응답에 같은 점수를 줘야 한다. 직접 테스트하기 전에는 알 수 없다.
- **만드는 절차**
  1. 초안을 쓴다
  2. 도메인 전문가(SME) 여러 명이 **서로 보지 않고** 같은 응답들을 채점한다
  3. 점수가 갈린 곳의 정의를 고친다
  4. 일치할 때까지 반복하고, 가능하면 다른 SME 그룹으로도 확인한다
  5. 그다음 LLM 심사를 붙여 사람과의 일치도를 잰다 ([일치도 측정과 신뢰도 검증](/notes/agent-evaluation/measuring-agreement))
- SME가 몇 명만 참여해도 rubric이 모호한 곳이 드러난다. 시스템에 대한 기대치를 맞추는 데도 도움이 된다.

## 주의할 점

- **편향**: 위치 편향, 긴 답을 좋게 보는 장황함 편향, 같은 계열 모델의 답을 좋게 보는 자기 선호 편향이 보고돼 있다 ([Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685)).
- **사람이 여전히 필요하다**: LLM 심사는 라벨링을 없애는 것이 아니라 줄여 준다. 처음 rubric을 만들고 심사를 검증할 때 사람 판단이 필요하다.
- **커스텀 심사는 필요할 때만**: 기성 평가 기준으로 충분한 작업이 많다. 심사 모델 파인튜닝은 rubric과 프롬프트를 다 다듬어도 안 될 때 마지막에 쓴다.

## 공식 문서

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) — Anthropic. 채점 방식 비교와 LLM 채점 팁
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) — LLM 심사의 편향과 사람과의 일치도 (2023)
