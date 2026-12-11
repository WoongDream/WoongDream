---
title: 일치도 측정과 신뢰도 검증
summary: %일치율과 상관계수 대신 kappa·alpha로 사람과 LLM 심사의 일치를 재고, 사람 라벨이 없으면 반복 채점으로 기준을 거르는 법
group: 핵심 개념
order: 20
updated: 2026-12-02
---

> LLM 심사를 믿으려면 **사람과 얼마나 같게 채점하는지**를 재야 한다. 지표는 우연한 일치를 걸러내는 **Krippendorff's alpha**를 기본으로 쓴다. 사람 라벨이 없으면 같은 입력을 여러 번 채점해 **스스로 일관된지**라도 본다.

## 쓰면 안 되는 지표

- **%일치율**: 우연히 맞는 경우를 걸러내지 않는다. 응답의 95%가 A, 5%가 B인 데이터라면 아무렇게나 골라도 90% 넘게 일치한다 ([Inter-rater reliability](https://en.wikipedia.org/wiki/Inter-rater_reliability)).
- **Pearson 상관계수**: 점수가 함께 오르내리는지만 본다. 한 평가자가 [1, 2, 3], 다른 평가자가 [3, 4, 5]를 주면 한 번도 일치하지 않았는데 상관은 1이다.

## 쓸 지표

| 지표 | 특징 | 언제 |
|---|---|---|
| [Cohen's kappa](https://en.wikipedia.org/wiki/Cohen%27s_kappa) | 우연 일치 보정. 평가자 2명. 순서형 척도는 가중 kappa(quadratic) | 사람 1명 vs 심사 모델 |
| [Krippendorff's alpha](https://en.wikipedia.org/wiki/Krippendorff%27s_alpha) | 우연 일치를 더 엄격히 보정. 평가자 수 제한 없음, 빠진 값 허용, 명목·순서·구간·비율 척도 모두 | 기본값. 여러 평가자, 반복 채점 |
| Gwet's AC2 | 점수가 한쪽으로 쏠린 데이터에서 kappa·alpha가 지나치게 낮게 나오는 문제를 줄인다 | 데이터가 심하게 편중될 때 |
| 순위 상관 | 순위의 일치 | pairwise 평가 |

alpha 해석은 사회과학에서 흔히 **0.800 이상**이면 신뢰하고, 0.667~0.800은 잠정적인 결론에만 쓴다 ([Krippendorff's alpha](https://en.wikipedia.org/wiki/Krippendorff%27s_alpha)).

```python
# pip install krippendorff scikit-learn
import krippendorff
from sklearn.metrics import cohen_kappa_score

# 행 = 평가자(사람 A, 사람 B, LLM 심사), 열 = 응답, 값 = 1~5점 (빠진 값은 nan)
ratings = [[4, 2, 5, 3], [4, 3, 5, 3], [5, 2, 5, 2]]
alpha = krippendorff.alpha(reliability_data=ratings, level_of_measurement="ordinal")
kappa = cohen_kappa_score(ratings[0], ratings[2], weights="quadratic")
```

## 사람과 LLM 심사의 일치 재기

- **평가자로 끼워 넣기**: 사람 평가자들 사이의 alpha를 구하고, LLM 심사를 평가자로 추가해 다시 구한다. 크게 떨어지지 않으면 사람만큼 믿을 만하다.
- **사람 라벨과 비교**: 더 흔한 방법이다. 라벨이 여러 개면 굳이 하나의 합의 점수로 합치지 않고 그대로 쓴다.
- **라벨이 몇 개뿐일 때**: 숫자보다 점수가 갈린 사례를 하나씩 읽는 정성 분석이 먼저다. 이런 사례를 보여 주면 제대로 된 라벨링이 필요하다는 설득 자료도 된다.

## 사람과 다르게 채점할 때

위에서부터 시도한다.

1. 기대치와 측정 방법이 맞는지 확인한다
2. 점수가 갈린 사례와 심사 모델이 쓴 이유를 읽는다
3. rubric과 프롬프트를 고치고, 경계 사례 few-shot을 넣는다
4. 길이 같은 체계적 편향을 확인한다
5. 기준을 잘게 나누고 프롬프트당 기준 수를 줄인다
6. pairwise를 시도한다
7. 마지막 수단으로 심사 모델을 파인튜닝하거나 별도 시스템을 만든다

## 사람 라벨이 없을 때: 반복 채점

한 평가자가 같은 대상을 반복 평가했을 때 얼마나 일치하는지를 [intra-rater reliability](https://en.wikipedia.org/wiki/Intra-rater_reliability)라고 한다. LLM 심사에도 같은 방법을 쓸 수 있다.

1. 같은 응답을 심사 모델로 여러 번(10회 이상, 넉넉히 15~20회) 채점한다
2. 회차 하나를 평가자 한 명으로 보고 alpha를 구한다
3. 엄격하게 높아야 통과다. 일관성이 낮은 기준은 버린다
4. 통과해도 **좋은 기준이라는 뜻은 아니다**. 일관되게 틀릴 수 있다. 모든 응답이 같은 점수를 받아 일치도가 높게 나온 것은 아닌지도 본다

더 엄격하게 보려면 시스템 지시나 역할을 바꾸거나, 과제와 무관한 문장을 앞에 붙이거나, 척도 방향을 뒤집어서도 같은 결과가 나오는지 본다.

## 공식 문서

- [Krippendorff's alpha](https://en.wikipedia.org/wiki/Krippendorff%27s_alpha) — 참고. 정의, 척도 종류, 해석 기준
- [Cohen's kappa](https://en.wikipedia.org/wiki/Cohen%27s_kappa) — 참고. 두 평가자 일치도와 가중 kappa
- [Inter-rater reliability](https://en.wikipedia.org/wiki/Inter-rater_reliability) — 참고. 평가자 간 일치도 지표 개관
- [Intra-rater reliability](https://en.wikipedia.org/wiki/Intra-rater_reliability) — 참고. 같은 평가자의 반복 일치도
- [fast-krippendorff](https://github.com/pln-fing-udelar/fast-krippendorff) — Python `krippendorff` 패키지
- [sklearn.metrics.cohen_kappa_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html) — scikit-learn kappa 함수 (`weights="quadratic"`)
