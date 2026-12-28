(() => {
  const library = document.getElementById('cs-notes');
  const tools = library.querySelector('.notes-tools');
  const search = tools.querySelector('input');
  const subject = tools.querySelector('select');
  const status = library.querySelector('.notes-status');
  const reset = library.querySelector('button');
  const normalize = text => text.normalize('NFC').toLowerCase().replace(/\s+/g, '');

  const groups = Array.from(library.querySelectorAll('section'), section => ({
    section,
    rows: Array.from(section.querySelectorAll('li'), row => ({
      row,
      text: normalize(section.dataset.subject + ' ' + row.querySelector('span').textContent)
    }))
  }));

  function filterNotes() {
    const words = search.value.trim().split(/\s+/).map(normalize);
    let total = 0;
    for (const { section, rows } of groups) {
      const selected = !subject.value || section.dataset.subject === subject.value;
      let visible = 0;
      for (const { row, text } of rows) {
        row.hidden = !selected || !words.every(word => text.includes(word));
        if (!row.hidden) visible++;
      }
      section.hidden = !visible;
      total += visible;
    }
    status.textContent = total ? `PDF ${total}개` : '검색 조건에 맞는 필기가 없습니다.';
    reset.hidden = total > 0;
  }

  search.addEventListener('input', filterNotes);
  subject.addEventListener('change', filterNotes);
  reset.addEventListener('click', () => {
    search.value = subject.value = '';
    filterNotes();
    search.focus();
  });
  filterNotes();
  tools.hidden = false;
})();
