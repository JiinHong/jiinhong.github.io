---
title: "프로그램의 성능은 무엇이 결정할까?"
date: 2026-10-01 15:30:00 +0900
categories: [CS Study, computer architecture]
tags: [컴퓨터구조, CPU, CPI]
description: "응답 시간과 처리량부터 명령어 수, CPI, 클럭 주기까지 프로그램의 실행 시간을 결정하는 요소를 살펴봅니다."
tistory_id: 35
---

![프로그램의 성능과 실행 시간](/assets/img/posts/cpu-performance/01.png)

C언어 같은 고급 언어로 작성한 프로그램은 CPU가 바로 이해할 수 없다. 먼저 <strong>컴파일러(Compiler)</strong> 가 고급 언어를 해당 CPU 아키텍처의 <strong>어셈블리어</strong>로 변환한다. 이후 <strong>어셈블러(Assembler)</strong> 가 어셈블리 명령어를 0과 1로 이루어진 <strong>기계어</strong>로 변환하여 Object File을 만든다. <strong>링커(linker)</strong>가 저렇게 만들어진 여러 Object File과 라이브러리 주소, 그리고 함수, 변수의 주소를 맞춰 하나의 실행 파일을 만드는 과정도 존재한다.

결국 CPU가 실제로 실행하는 것은 우리가 작성한 소스 코드가 아니라, 여러 번의 번역 과정을 거쳐 만들어진 <strong>기계어 명령어</strong>다.

<strong> </strong>

그렇다면 이렇게 만들어진 프로그램의 <strong>성능은 무엇으로 판단할 수 있을까?</strong>

## 성능의 기준은 결국 시간이다

컴퓨터의 성능을 정의하는 방법은 여러 가지가 있을 것 같지만, 가장 직접적인 기준은 <strong>어떤 작업을 끝내는 데 얼마나 시간이 걸렸는가</strong>이가.

따라서 성능은 실행시간의 역수로 표현할 수 있다.

![성능과 실행 시간의 관계](/assets/img/posts/cpu-performance/02.png)

예를 들어 같은 프로그램을 컴퓨터 A에서는 10초, 컴퓨터 B에서는 5초 만에 실행했다고 하자.

B는 A보다 실행시간이 절반이므로 성능은 2배다.

즉,

> **성능을 직접 결정하는 것은 시간이다.**

## Response Time과 Throughput

컴퓨터의 성능을 바라볼 때 자주 등장하는 두 가지 개념이 Response Time과 Throughput이다.

### Response Time

Response Time은 <strong>하나의 작업이 시작해서 끝날 때까지 걸린 시간</strong>을 의미한다.

예를 들어 어떤 요청을 보낸 뒤 결과를 받기까지 200ms가 걸렸다면 Response Time은 200ms이다.

### Throughput

Throughput은 <strong>일정 시간 동안 얼마나 많은 작업을 처리할 수 있는가</strong>를 의미한다.

예를 들어 서버가 1초 동안 1,000개의 요청을 처리할 수 있다면 처리량은 초당 1,000개의 요청이다.

두 값이 반드시 동시에 개선되는 것은 아니다.

예를 들어 CPU 코어를 여러 개 추가하면 여러 작업을 동시에 처리할 수 있으므로 Throughput은 증가할 수 있다.

하지만 하나의 프로그램이 병렬화되지 않는다면 그 프로그램 하나의 Response Time은 크게 줄어들지 않을 수도 있다.

### 실행시간

프로그램을 실행했을 때 실제로 10초가 걸렸다고 해서 CPU가 10초 동안 계속 그 프로그램만 계산한 것은 아닐 수 있다.

#### Elapsed Time

Elapsed Time은 프로그램을 시작한 순간부터 종료될 때까지 실제로 흐른 전체 시간이다.

여기에는 CPU 연산 외에도 다음과 같은 시간이 포함될 수 있다.

- 디스크 I/O
- 메모리 대기
- 네트워크 대기
- 운영체제 작업
- 다른 프로그램이 CPU를 사용하는 시간

즉 사용자가 실제로 기다린 시간과 가깝다.

#### CPU Time

CPU Time은 그중에서 <strong>CPU가 해당 프로그램을 실행하기 위해 실제로 사용한 시간</strong>이다.

컴퓨터 구조에서는 CPU 자체의 성능을 비교하고 싶기 때문에 주로 <strong>CPU Time</strong>에 관심을 둔다.

### CPU Time은 무엇에 의해 결정될까?

![CPU 클럭 주기](/assets/img/posts/cpu-performance/03.png)
_CPU Clocking_

CPU는 일정한 박자에 맞춰 동작한다. 이 박자를 만들어주는 것이 <strong>Clock</strong>이다.

한 번의 Clock 주기를 <strong>Clock Cycle</strong>이라고 하고, 한 사이클에 걸리는 시간을 <strong>Clock Cycle Time</strong> 또는 <strong>Clock Period</strong>라고 한다.

Clock Cycle Time = 250ps 라면, 한 번의 사이클이 진행되는데 250ps가 걸린다는 뜻이다.

반대로 Clock Rate는 1초 동안 몇 번의 Clock Cycle이 발생하는지를 의미한다.

따라서 둘은 역수 관계이다.

![클럭 속도와 주기의 관계](/assets/img/posts/cpu-performance/04.png)

### CPU 실행시간

어떤 프로그램을 실행하는 데 총 1,000개의 Clock Cycle이 필요하고, 한 Clock Cycle에 1ns가 걸린다고 하자.

그러면 프로그램의 CPU 실행시간은 1,000 × 1ns = 1,000ns 가 된다.

따라서 다음과 같이 표현할 수 있다.

![CPU 실행 시간과 클럭 사이클 수](/assets/img/posts/cpu-performance/05.png)

Clock Rate를 이용하면 다음과 같이 쓸 수도 있다.

![클럭 속도로 나타낸 CPU 실행 시간](/assets/img/posts/cpu-performance/06.png)

하지만 여기서 또 하나의 질문이 생긴다.

<strong>프로그램에 필요한 Clock Cycle의 수는 무엇에 의해 결정될까?</strong>

### CPI (Clock Cycle per Instruction)

하나의 명령어를 실행하는 데 필요한 평균 Clock Cycle 수를 <strong>CPI(Clock Cycles Per Instruction)</strong> 라고 한다.

예를 들어, 어떤 프로그램이 100개의 명령어를 실행하고 평균 CPI가 2라면, 200개의 Clock Cycle이 필요하다.

![명령어 수와 CPI의 관계](/assets/img/posts/cpu-performance/07.png)

따라서, 앞에서 구한 CPU Time 공식과 결합하면 다음과 같다.

![CPU 실행 시간 공식](/assets/img/posts/cpu-performance/08.png)

### CPU 실행 시간을 결정하는 세 요소

- Instruction Count
- CPI
- Clock Cycle Time

단순히 CPU의 <strong>GHz가 더 높다고 해서 프로그램이 무조건 더 빨리 실행되는 것은 아니다.</strong>

Clock Rate가 높더라도 더 많은 명령어를 실행하거나 CPI가 더 높다면 실행시간은 오히려 길어질 수 있다.

#### Clock Cycle Time만 보면 안 되는 이유

컴퓨터 A

Clock Cycle Time = 250ps

CPI = 2

컴퓨터 B

Clock Cycle Time = 500ps

CPI = 1.2

같은 수의 명령어를 실행한다고 할 때, 명령어 하나당 평균 시간은 각각

A : 250 * 2 = 500ps

B : 500 * 1.2 = 600ps

가 된다.

B의 CPI가 더 작지만 Clock Cycle 자체가 더 길기 때문에 결과적으로 A가 더 빠르다.

#### 컴파일러의 영향

같은 프로그램이라도 컴파일러가 어떤 기계어 명령어를 생성하느냐에 따라 Instruction Count와 CPI가 달라질 수 있다.

어떤 프로그램의 실행시간이 15초였다고 하자.

새로운 컴파일러가 실행 명령어 수를 기존 0.6배로 줄였지만, CPI가 1.1배 증가했다면

CPU Time은 15 × 0.6 × 1.1 = 9.9초 이다. (왜냐면, 명령어의 수 * CPI * Clock Cycle Time 이니까 기존보다 0.6 × 1.1배인 것이다)

CPI가 증가했지만, 명령어 수가 크게 감소하여 전체 실행시간이 줄어들었다.

즉 프로그램의 성능에는 CPU 뿐만 아니라 컴파일러도 영향을 미친다.

> <strong>결국 성능은 시간이라는 요소로 결정되며, 프로그램의 CPU 실행시간은 “몇 개의 명령어를 실행하는지(Instruction Count) × 명령어 하나에 평균 몇 사이클이 필요한지(CPI) × 한 사이클이 얼마나 긴지(Clock Cycle Time)”로 결정된다.</strong>

#### 버블 정렬의 컴파일러 최적화 비교

![컴파일러 최적화에 따른 버블 정렬 성능 비교](/assets/img/posts/cpu-performance/09.png)
_버블 정렬에 컴파일러 최적화를 적용했을 때의 성능, 명령어 개수, CPI의 비교_

이 표는 최적화 컴파일러가 버블 정렬 프로그램의 성능, 컴파일 시간, 클럭 사이클, 명령어 개수, CPI 등에 미치는 영향을 보여준다. CPI는 최적화하지 않은 코드(None)가 가장 좋고, 명령어 개수는 O1이 가장 적다. 하지만 가장 빠른 것은 O3이다.

이 결과는 프로그램 성능에 대한 정확한 척도가 오로지 실행시간뿐임을 알려준다.

## 참고 문헌

David A. Patterson, John L. Hennessy, 『컴퓨터 구조 및 설계: 하드웨어/소프트웨어 인터페이스 MIPS Edition 6판』, 한티미디어, 2024.

---

**computer architecture** · [코드 실행 과정](/posts/from-c-to-cpu/) · [CPU 연산 원리](/posts/cpu-arithmetic/)
