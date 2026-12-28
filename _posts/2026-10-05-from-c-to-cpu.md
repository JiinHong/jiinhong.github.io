---
title: "우리가 작성한 코드는 CPU에서 어떻게 실행될까?"
date: 2026-10-05 01:40:00 +0900
categories: [CS Study, computer architecture]
tags: [컴퓨터구조, CPU, MIPS]
description: "C의 조건문과 함수 호출이 MIPS 명령어로 바뀌는 과정과 링커, 로더가 하는 일을 따라갑니다."
tistory_id: 36
---

![C 코드에서 기계어까지의 번역 과정](/assets/img/posts/from-c-to-cpu/01.png)
_C 언어의 번역 계층_

다음은 C 언어가 어떤 과정을 거쳐서 실행이 되는지 경로를 나타낸 그림이다. CPU가 실행되도록 명령하는 지시어는 어디에서 만들어지고, 우리가 작성한 'if', 'for', 함수 호출은 CPU에서 어떤 모습으로 실행될까?

## C 코드 한 줄은 어떤 명령어가 될까?

```c
a = b + c;
```

위의 코드가 C컴파일러에 의해 컴파일되면 개념적으로 아래와 같은 MIPS 어셈블리 명령어가 된다.

```text
add $s0, $s1, $s2
```

하지만 이 명령도 CPU가 직접 읽는 형태는 아니다.

```text
add $s0, $s1, $s2
↓ Assembler(어셈블러)
000000 10001 10010 10000 00000 100000
```

이와 같이 어셈블러를 거쳐서 이진수 형태의 기계어로 변환된 뒤 실행된다.

이러한 명령어 집합(Instruction Set)은 소프트웨어와 하드웨어 사이의 약속이다.

MIPS 체계에서, 'add'라는 연산 명령은 CPU 내부에 32비트 레지스터에 들어가서 실행되는데, 그 32비트에 해당하는 약속은 아래와 같다.

![MIPS R형 명령어의 비트 구성](/assets/img/posts/from-c-to-cpu/02.png)
_MIPS R-Type 명령어 필드_

## CPU는 'if'문과 'for'문을 모른다

```c
if (a < b)
    x = x + 1;
```

예를 들어, 위의 코드가 최종적으로 CPU에게 전달될 때는 if 라는 개념이 없고, 아래와 같은 지시어로 변환되는 과정을 거친다.

```text
# a는 $s0, b는 $s1, x는 $s2에 할당되어 있다고 가정함

slt $t0, $s0, $s1             # a < b이면 $t0에 1을 넣고, a >=b 이면 $t0에 0을 넣음
beq $t0, $zero, Exit          # $t0 == 0이면 Exit으로 이동
addi $s2, $s2, 1             # x = x + 1을 의미하는 명령어

Exit:
```

이와 같은 형태로 조건을 검사하고 PC(Program Counter : 다음 실행할 명령어 주소를 가지고 있는 CPU 내부에 별도의 레지스터)를 다른 위치로 바꾼다.

<strong>*여기서 한 가지 궁금한 점이 생긴다. 우리가 평소에 작성하는 코드에 (if문이나 for문처럼) 비교+분기를 하는 코드가 매우 자주 발생하는데, 왜 a &lt; b를 비교하는 명령어(slt : set less than)와 분기하는 명령어(beq : branch if equal)를 나눠놓았을까?</strong>

![CPU 클럭 주기](/assets/img/posts/from-c-to-cpu/03.png)
_CPU Clocking_

그 이유는 Clock Cycle Time에 있다. CPU는 Clock Cycle Time이라는 일정한 박자에 맞춰 동작하는데, 비교하는 명령어와 분기하는 명령어를 합치면, Clock Cycle Time을 늦춰야해서 전체적인 비효율을 야기한다. 예를 들어, slt(비교)를 실행하는데 1ns가 걸린다고 하고, beq(분기)를 실행하는데 1ns가 걸린다고 가정하고, 이 둘을 합친 명령어 bge(비교+분기)가 있다고 가정한 뒤, bge는 실행하는데 1.5ns가 걸린다고 가정해보자. 이 bge라는 명령 때문에, 1ns 기준으로 설정되어있던 CPU의 Clock Cycle Time을 1.5ns 기준으로 늦춰야한다.

하드웨어는 간단해야한다는 본 노이만 연구팀의 경고를 준수하여 복잡한 bge(비교+분기) 명령어를 제외시켰다고 전공책에서도 설명하고 있다.

이처럼, 고급 언어가 제공하는 if, for, while은 CPU에 존재하는 기능이 아니다. 결국 컴파일러에 의해 CPU가 이해할 수 있는 비교, 분기, 점프 등의 형태로 분해된다.

## 그렇다면 함수 호출은 어떻게 할까?

```c
result = sum(a,b);
```

C 언어에서는 한 줄이지만, CPU 입장에서는 준비해야할 것이 많다.

먼저, a,b와 같은 인수를 $a0 ~ $a3 (argument) 레지스터에 넣도록 약속되어있다.

그리고 jal(Jump and Link) 명령어를 통해, sum 함수 코드가 작성되어있는 주소로 jump한 뒤, 함수가 실행 완료된 뒤 다시 돌아올 주소를 $ra (return address) 레지스터에 저장한다. 그리고 반환값(결과값)은 $v0 (value) 레지스터에 담는다.

함수가 실행 완료되면 아래와 같은 jr(Jump Register) 명령어를 통해 다시 돌아온다.

```text
jr $ra
```

여기서 호출하는 행위를 하는 함수를 Caller라고 하고, sum 함수와 같이 호출을 당하는 함수는 Callee라고 한다.

여기서, 레지스터는 32개로 한정적이기 때문에, Caller는 Callee를 호출하기 전에 필요한 값들을 stack에 저장해놓는 과정을 수행한다. 그 예시 코드(return address 저장해놓는 과정)는 아래와 같다.

```text
addi $sp, $sp, -4     # sp(stack pointer)를 4byte 내려서 stack에 4byte 공간 확보 (32비트 확보)
sw $ra, 0($sp)          # caller가 돌아갈 주소 저장 (밑의 jal 명령어에 의해 이 값이 날아가지 않게끔)

jal sum                       # jal 명령어가 sum 실행 후 돌아올 주소를 $ra에 덮어씀

lw $ra, 0($sp)           # 기존 return address 복구
addi $sp, $sp, 4        # stack 원상복구
```

이 외에도 지역 변수, 추가 인수 등을 레지스터에 저장할 공간이 부족할 때도 stack 메모리를 사용한다. 아래는 그에 따른 stack pointer의 이동을 보여준다.

![함수 호출 단계별 스택 할당](/assets/img/posts/from-c-to-cpu/04.png)
_함수 호출 전, 중, 후의 스택 할당_

## 

## 어셈블러로 만들어진 기계어 파일들은 어떻게 실행될까?

위와 같은 명령어들을 어셈블러가 이진 형태로 된 기계어 파일들(Object File : 파일 형식은 '.o')로 만들어도 바로 실행되는 것은 아니다. 실제 프로그램은 여러 개의 Object File과 라이브러리로 구성될 수 있기 때문이다.

따라서 이 파일들을 하나로 연결하는 링커(Linker)가 필요하다. 예를 들어, 어떤 Object File에서 다른 파일에 정의된 sum 함수를 호출한다고 하자. 각 파일이 따로 어셈블되었기 때문에 sum이 메모리의 어디에 위치할지 알 수 없다.

링커는 다음과 같은 과정으로 최종적인 실행 파일(Executable File)을 만든다.

- 다른 파일에 정의된 함수나 변수의 참조를 연결하고
- 코드와 데이터가 배치될 주소를 결정하고
- 명령어 안의 주소를 실제 배치에 맞게 수정한다.

\*라이브러리 코드의 경우, 실행 파일에 미리 포함시키는 정적 링킹 방식도 있지만, 실행할 때 필요한 라이브러리를 연결하는 동적 링킹(Dynamic Linking) 방식도 있다. 더 나아가, 처음 호출될 때만 해당 루틴을 연결하는 지연 링킹(Lazy Linking) 방식도 존재한다.

최근 운영체제 시스템에서 프로그램을 실행할 때에도 DLL(Dynamic Linking Library)가 디폴트이다.

![동적 링크 라이브러리의 지연 링킹](/assets/img/posts/from-c-to-cpu/05.png)
_지연 링킹을 통한 동적 링크 라이브러리_

마지막으로, 운영체제의 로더(Loader)가 실행 파일의 코드와 데이터를 메모리에 적재하고, 스택과 레지스터 등을 초기화한 뒤, 프로그램의 시작 지점으로 실행 흐름을 넘긴다.

전체 흐름을 요약하자면, 아래와 같다.

C 코드 -&gt; Compiler -&gt; Assembly 코드 -&gt; Assembler -&gt; Object File

-&gt; Linker -&gt; Executable File -&gt; Loader -&gt; Memory -&gt; CPU 실행

## 참고 문헌

David A. Patterson, John L. Hennessy, 『컴퓨터 구조 및 설계: 하드웨어/소프트웨어 인터페이스 MIPS Edition 6판』, 한티미디어, 2024.

---

**computer architecture** · [프로그램 성능](/posts/cpu-performance/) · [CPU 연산 원리](/posts/cpu-arithmetic/)
