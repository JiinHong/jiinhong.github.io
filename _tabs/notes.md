---
title: CS 필기
description: 아이패드 굿노트에 정리한 컴퓨터 과학 과목별 PDF 필기 모음
permalink: /notes/
icon: fas fa-book-open
order: 0
---

{% assign pdfs = '' | split: '' %}
{% for file in site.static_files %}
  {% assign prefix = file.path | slice: 0, 7 %}
  {% assign extension = file.extname | downcase %}
  {% if prefix == '/notes/' and extension == '.pdf' %}
    {% assign pdfs = pdfs | push: file %}
  {% endif %}
{% endfor %}
{% assign subjects = pdfs | sort: 'path' | group_by_exp: 'pdf', "pdf.path | remove_first: '/notes/' | split: '/' | pop | join: ' / ' | default: '기타'" %}

<div id="cs-notes" lang="ko">
  {% if pdfs.size == 0 %}
    <div class="notes-empty">
      <i class="fas fa-book-open" aria-hidden="true"></i>
      <div>
        <strong>첫 필기를 준비하고 있습니다.</strong>
        <p>아이패드 굿노트에 정리한 내용을 과목별 PDF로 올릴 예정입니다.</p>
      </div>
    </div>
    {% assign articles = site.posts | where_exp: 'post', "post.categories contains 'CS Study' or post.categories contains 'CS' or post.categories contains '컴퓨터과학'" %}
    {% assign topics = articles | group_by_exp: 'post', 'post.categories | last' %}
    {% if topics.size > 0 %}
      <h2>먼저 읽어 볼 CS 글</h2>
      <ul>
        {% for topic in topics limit: 4 %}
          {% assign article = topic.items | first %}
          <li>
            <a href="{{ article.url | relative_url | escape }}">
              <i class="far fa-file-alt" aria-hidden="true"></i>
              <span>{{ article.title | escape }}</span>
            </a>
          </li>
        {% endfor %}
      </ul>
    {% endif %}
    <a class="notes-more" href="{{ '/categories/' | relative_url }}">주제별 글 보기 <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
  {% else %}
    <p>굿노트로 정리한 필기입니다. 보고 싶은 필기를 누르면 새 탭에서 PDF가 열립니다.</p>
    <div class="notes-tools" role="search" aria-label="CS 필기" hidden>
      <select aria-label="과목 선택">
        <option value="">모든 과목</option>
        {% for subject in subjects %}
          <option value="{{ subject.name | escape }}">{{ subject.name | escape }}</option>
        {% endfor %}
      </select>
      <input type="search" aria-label="과목 또는 필기 제목 검색" placeholder="과목 또는 필기 제목 검색">
    </div>
    <div class="notes-status" role="status" aria-atomic="true">PDF {{ pdfs.size }}개</div>
    <button type="button" hidden>검색 조건 초기화</button>
    {% for subject in subjects %}
      <section data-subject="{{ subject.name | escape }}">
        <h2>{{ subject.name | escape }}</h2>
        <ul>
          {% for pdf in subject.items %}
            {% assign href = pdf.path | url_encode | replace: '%2F', '/' | replace: '+', '%20' | prepend: site.baseurl %}
            {% assign note_title = pdf.basename | replace: '_ ', ' · ' | escape %}
            <li>
              <a class="note-link" href="{{ href | escape }}" type="application/pdf" target="_blank" rel="noopener">
                <i class="far fa-file-pdf" aria-hidden="true"></i>
                <span>{{ note_title }}</span>
                <span class="note-action">
                  PDF 보기
                  <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  <span class="visually-hidden">(새 탭)</span>
                </span>
              </a>
            </li>
          {% endfor %}
        </ul>
      </section>
    {% endfor %}
    <script defer src="{{ '/assets/js/notes.js' | relative_url }}"></script>
  {% endif %}
</div>
