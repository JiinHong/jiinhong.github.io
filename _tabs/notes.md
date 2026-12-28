---
title: CS Note
description: 아이패드 굿노트에 정리한 컴퓨터 과학 과목별 PDF 필기 모음
permalink: /notes/
icon: fas fa-book-open
order: 0
---

{% include note-subjects.html %}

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
    {% for subject in subjects %}
      <section id="subject-{{ subject.name | slugify | escape }}">
        <h2>{{ subject.name | escape }}</h2>
        <ul>
          {% for pdf in subject.items %}
            <li>{% include note-link.html pdf=pdf %}</li>
          {% endfor %}
        </ul>
      </section>
    {% endfor %}
  {% endif %}
</div>
