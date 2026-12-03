---
title: Agent Skills
summary: 에이전트에게 한 종류의 일을 가르치는 폴더(SKILL.md)를 필요할 때만 불러오는 개방 표준과, 잘 쓰는 법
group: 핵심 개념
order: 20
updated: 2026-12-03
---

> skill은 지시와 스크립트·참고 자료를 담은 평범한 폴더다. 에이전트는 시작할 때 **이름과 설명(description)만** 보고, 일이 맞을 때만 본문을 불러온다. 그래서 설명이 트리거를 전부 책임지고, 본문에는 **모델이 모르는 것만** 쓴다.

## 무엇인가

```text
my-skill/          # 폴더 이름 == name
├── SKILL.md       # 필수: 머리말 + 지시
├── scripts/       # 실행 코드
├── references/    # 필요할 때 읽는 문서
└── assets/        # 템플릿, 파일
```

| 머리말 | 필수 | 제약 |
|--------|------|------|
| `name` | O | 64자 이하, 소문자·숫자·하이픈, 폴더 이름과 같게 |
| `description` | O | 1024자 이하. 무엇을 하고 언제 쓰는지 |
| `license`, `compatibility`(500자 이하), `metadata`, `allowed-tools`(실험적) | | |

불러오는 순서(점진적 공개): 메타데이터(~100 토큰, 항상) → 본문(활성화 때, 5,000 토큰 이하 권장) → 리소스(필요할 때). 검증은 `skills-ref validate ./my-skill`.

## 설명 쓰기

- "Use this skill when…"처럼 **언제 쓰는지**를 쓴다. 내부 동작보다 사용자 의도를 쓴다.
- 사용자가 분야를 직접 말하지 않는 상황까지 적극적으로 나열한다.
- 에이전트는 기본 능력을 넘는 일에 skill을 찾는다. 단순한 일에는 안 불릴 수 있고, 그게 맞다.

## 본문 쓰기

- **"나 없이 틀리겠나?"** 아니면 지운다. 모델이 아는 것을 설명하지 않는다.
- 함수처럼 범위를 잡는다. 조회와 포맷은 하나, DB 관리까지 넣으면 둘이다.
- **구체성을 취약성에 맞춘다**: 방법이 여럿 통하면 이유와 확인할 것을 주고 메뉴 대신 기본값을 준다. 깨지기 쉬운 일은 "정확히 이 명령, 플래그 추가 금지"처럼 고정한다.
- 쓸모 있는 장치: 환경의 함정(gotchas), 검증 루프(작업 → 검증 → 수정), 출력 템플릿, 파괴적 작업 전 계획 → 확인 → 실행, 체크리스트, 매번 다시 짜는 로직은 scripts/로.
- **효과를 증명한다**: 같은 케이스를 skill 있음/없음으로 돌려 통과율 차이와 토큰·시간 비용을 비교한다.

## 예: grill-me

[grill-me](https://github.com/mattpocock/skills)는 120단어 남짓으로 계획을 질문 공세로 다듬는 skill이다. 트리거(사람만 부름)와 행동(질문하기)을 두 skill로 나눴고, 질문마다 추천 답을 함께 내고(메뉴 대신 기본값), 한 번에 하나만 묻고, 사실은 코드에서 찾고 결정은 사용자에게 맡긴다. 짧은 skill도 모든 줄이 제 몫을 하면 충분하다.

## 공식 문서

- [Agent Skills specification](https://agentskills.io/specification) — 폴더 구조, 머리말 제약, 점진적 공개, 검증
- [Agent Skills overview (Claude)](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) — Claude에서 쓰는 법
- [Skills (Claude Code)](https://code.claude.com/docs/en/skills) — `disable-model-invocation` 등 Claude Code 전용 필드
- [anthropics/skills](https://github.com/anthropics/skills) — 예제 skill 모음
