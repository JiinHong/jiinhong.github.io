# [박진홍의 개발 블로그](https://jiinhong.github.io/)

Jekyll과 [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy)를 사용합니다.

## 아이패드에서 굿노트 올리기

1. 굿노트에서 공개할 페이지만 골라 필기와 함께 PDF로 내보낸 후 파일 앱에 저장합니다.
2. [과목 폴더](https://github.com/JiinHong/jiinhong.github.io/tree/main/notes)를 열고 **Add file → Upload files**에서 PDF를 선택합니다.
3. **Commit changes**로 main에 반영합니다. [배포](https://github.com/JiinHong/jiinhong.github.io/actions/workflows/pages-deploy.yml)가 끝나면 [CS Note](https://jiinhong.github.io/notes/)에 자동으로 나타납니다.

예를 들어 `notes/운영체제/01 프로세스와 스레드.pdf`는 운영체제 목록에 ‘01 프로세스와 스레드’로 표시됩니다. 파일명 앞에 번호를 붙이면 수업 순서대로 정렬됩니다. [새 과목 추가 방법](notes/README.md)

이 저장소는 공개되어 있습니다. 올리기 전 이름, 학번, 개인 정보와 공개할 수 없는 강의 자료가 포함되지 않았는지 확인하세요.

## 글 쓰기

`_posts/YYYY-MM-DD-slug.md` 파일을 만들고 아래 머리말 다음에 본문을 씁니다. 기존 글의 주소를 유지하려면 파일명은 그대로 두고 제목만 변경합니다.

```yaml
---
title: "프로세스와 스레드"
date: 2026-12-28 10:00:00 +0900
categories: [CS Study, 운영체제]
tags: [운영체제, 프로세스, 스레드]
---
```

그림은 `assets/img/posts/slug/`에 넣고 `![설명](/assets/img/posts/slug/01.png)`로 연결합니다. 로컬에서는 `bundle install` 후 `bundle exec jekyll serve`를 실행합니다.
