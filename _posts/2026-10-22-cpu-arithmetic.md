---
title: "CPU 연산 원리 (덧셈, 곱셈, 나눗셈, 부동소수점)"
date: 2026-10-22 23:01:00 +0900
categories: [CS Study, computer architecture]
tags: [컴퓨터구조, CPU, 부동소수점]
description: "전가산기부터 곱셈과 나눗셈 회로, 단정밀도 부동소수점 덧셈까지 예제로 살펴봅니다."
tistory_id: 37
---

## 1. 덧셈

덧셈은 CPU의 ALU(Arithmetic Logic Unit, 산술 논리 연산 장치) 내부에 있는 전가산기(Full Adder)로 연산된다.

A+B 연산에서 Full Adder는 <strong>A의 n번째 비트, B의 n번째 비트, 올림수</strong> 이렇게 3개의 입력으로 연산한다.

출력은 <strong>결과 비트</strong>와 <strong>다음 자리로 올려보낼 올림수</strong>가 된다.

6+7=13을 예로 들면,

![6과 7의 이진 덧셈](/assets/img/posts/cpu-arithmetic/01.png)

<strong>결과 비트와 올림수를 연산하는 논리</strong>는 다음과 같다.

<strong>결과 비트 : A XOR B XOR C</strong> -&gt; A,B,C 중에 1이 홀수개이면 1, 짝수개이면 0

<strong>다음 올림수 : (A AND B) OR (A AND C) OR (B AND C)</strong> -&gt; 세 입력 중 1이 두 개 이상이면 1

첫 번째 입력 : 1, 0, 0 -&gt; 1(결과), 0(다음 자리의 올림수)

두 번째 입력 : 1, 1, 0 -&gt; 0, 1

세 번째 입력 : 1, 1, 1 -&gt; 1, 1

네 번째 입력 : 0, 0, 1 -&gt; 1, 0

최종 결과는 destination register에 저장된다.

### 오버플로우 검사

![부호 있는 덧셈의 오버플로우 검사](/assets/img/posts/cpu-arithmetic/02.png)
_부호있는 덧셈용 오버플로우 검사 프로그램_

A,B의 부호가 다를 경우, 오버플로우가 불가능하다.

따라서, 부호가 같은 경우만 검사해주면 된다. (2~4번째 줄에서 부호가 다른지 xor로 검사)

A,B의 부호가 같을 경우, 덧셈 결과에서 부호가 바뀌어있다면 오버플로우가 발생했다는 의미이다. (5~7번째 줄에서 xor로 계산한 결과의 마지막 비트를 통해 판별 가능하다)

## 2. 곱셈

![이진 곱셈 예시](/assets/img/posts/cpu-arithmetic/03.png)

초등학생 때 배운 곱셈 연산 과정은 다음과 같다.

CPU에서는 이 과정을 아래와 같이 진행할 수 있다.

![곱셈의 자리 이동](/assets/img/posts/cpu-arithmetic/04.png)

이해하기 쉽도록, 4비트 × 4비트 곱셈으로 표현해보았다.

A × B라고 가정하면,

A는 왼쪽으로 한 칸씩 옮기고, B는 오른쪽으로 한 칸씩 옮겨가면서 B의 맨 오른쪽 비트가 1이면 A의 값을 계산 결과에 더하는 방식이다.

이 방식을 하드웨어로 표현한 그림이다.

![곱셈 하드웨어](/assets/img/posts/cpu-arithmetic/05.png)
_곱셈 하드웨어_

Multiplicand를 A, Multiplier를 B, Product를 계산 결과가 저장되는 곳이라고 생각하면 된다.

하지만, 직관적으로 생각해보면 뭔가 비트가 낭비되고 있다는 생각이 드는데,, Mutiplicand가 오른쪽으로 옮겨간다는 이유로 32비트가 낭비되고 있다. 그리고 Multiplier도 오른쪽으로 한 비트씩 사라지게 되는데, 32비트를 계속 낭비하고 있다는 느낌이 든다.

이런 낭비는 아래와 같이 개선될 수 있다.

![개선된 곱셈 하드웨어](/assets/img/posts/cpu-arithmetic/06.png)
_개선된 곱셈 하드웨어_

이 하드웨어에서는 Product의 오른쪽에 Multipliter를 넣어놓고 연산을 시작한다. (어차피 오른쪽으로 한 칸씩 shift하여, 최종적으로는 다 사라질 것이기 때문에)

Product의 맨 오른쪽 비트가 1이면, Multiplicand을 Product의 오른쪽 절반에 더해준다.

0이면, 패스한다.

이 과정을 비트 수만큼 반복하면 Product에 최종 결과가 남게 된다.

<strong>*곱셈 병렬화</strong>

![곱셈 병렬 처리기](/assets/img/posts/cpu-arithmetic/07.png)
_곱셈 병렬 처리기_

원래 곱셈 연산은 비트 수만큼 반복해야하지만, 여러 ALU를 이용하면 log(비트 수)만큼만 반복해도 된다.

ex) 32비트의 경우, 32번이 아니라, 5번만 반복해도 된다.

여러 ALU가 필요하기 때문에 비용이 많이 들어서, 성능과 트레이드오프 관계이다.

## 3. 나눗셈

![나눗셈 예시](/assets/img/posts/cpu-arithmetic/08.png)

초등학생 때 배운 나눗셈은 다음과 같다.

인간은 얼마나 빼야할지 직관적으로 알고 있지만, CPU 연산 장치는 직접 빼서 음수가 나와야 중지해야함을 알 수 있다.

![이진 나눗셈 예시](/assets/img/posts/cpu-arithmetic/09.png)

다음과 같이, 빼보고 음수이면 다시 원상복구 시켜서 진행하는 과정으로 진행된다.

![나눗셈 하드웨어](/assets/img/posts/cpu-arithmetic/10.png)
_나눗셈 하드웨어_

이 과정을 하드웨어로 구현하면 위와 같다.

Divisor가 나눠지는 수, Quotient가 몫, Remainder는 나머지를 뜻하고, 나누는 수(제수)는 처음에 Remainder에 저장되어있다.

이 하드웨어도 위의 곱셈 하드웨어와 마찬가지로, 개선할 여지가 있다. Divisor가 64비트로 낭비되고 있다는 것과 Remainder가 빼지면서 오른쪽 나머지가 낭비되고 있다는 것을 알 수 있다.

![개선된 나눗셈 하드웨어](/assets/img/posts/cpu-arithmetic/11.png)
_개선된 나눗셈 하드웨어_

위는 이러한 낭비를 개선한 하드웨어이다.

아래와 같은 과정으로 나눗셈이 진행된다.

![나눗셈의 단계별 계산](/assets/img/posts/cpu-arithmetic/12.png)

## 4. 부동소수점

부동소수점의 경우, 보다 정확한 정밀도를 위해서 32비트 레지스터에 다음과 같이 표현된다.

부호 비트 : 1 bit

지수 비트 : 8 bits

프랙션 비트(소수점 밑자리) : 23 bits

![단정밀도 부동소수점 비트 구성](/assets/img/posts/cpu-arithmetic/13.png)
_단일정밀도_

![단정밀도 부동소수점의 값](/assets/img/posts/cpu-arithmetic/14.png)

간단하게 하면 이렇게 표현할 수 있다.

지수 비트에는 기본적으로 Bias라는 값이 더해져서 저장된다 (Bias는 32비트일 경우 127, 16비트일 경우 15)

Bias는 지수를 음수, 양수 둘 다 표현하기 위해서 더해지고, 연산할 때에도 고려해야한다. (예를 들어, 지수 비트끼리 더하면 Bias가 두 번 더해지기 때문에 한 번 빼줘야함)

덧셈을 진행하기 위해서는 지수 비트(Exponent bits)를 먼저 동일하게 맞춰야한다. 지수 비트는 더 큰 비트인 수에 맞추도록 약속되어있다.

1. 작은 지수를 갖는 수를 지수가 큰 수와 일치할 때까지 오른쪽으로 자리이동한다.
2. fraction 비트를 더한다.
3. 오버플로우와 언더플로우를 검사한다.
4. s, exponent, fraction 포맷에 맞춰 결과를 자리맞춤한다.

위의 과정을 하드웨어로 표현하면 아래와 같다.

![부동소수점 덧셈 전용 산술 유닛](/assets/img/posts/cpu-arithmetic/15.png)
_부동소수점 덧셈 전용 산술 유닛의 블록 다이어그램_

---

**computer architecture** · [프로그램 성능](/posts/cpu-performance/) · [코드 실행 과정](/posts/from-c-to-cpu/)
