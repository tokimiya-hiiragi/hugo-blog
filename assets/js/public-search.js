const form = document.querySelector('.search-entry-page');
const field = document.querySelector('#public-search');
const status = document.querySelector('#public-search-status');
const results = document.querySelector('#public-results');
const indexURL = document.currentScript.dataset.index;
field.value = new URLSearchParams(location.search).get('q') || '';

function highlight(node, text, query) {
  const normalized = text.toLocaleLowerCase();
  let offset = 0;
  let match = normalized.indexOf(query);
  while (match >= 0) {
    const mark = document.createElement('mark');
    mark.className = 'search-highlight';
    mark.textContent = text.slice(match, match + query.length);
    node.append(text.slice(offset, match), mark);
    offset = match + query.length;
    match = normalized.indexOf(query, offset);
  }
  node.append(text.slice(offset));
}

async function initialize() {
  const response = await fetch(indexURL);
  if (!response.ok) throw new Error('Search index unavailable');
  const index = await response.json();
  function render() {
    const query = field.value.trim().toLocaleLowerCase();
    results.replaceChildren();
    if (!query) {
      status.textContent = '输入关键词搜索文章。';
      return;
    }
    for (const entry of index) {
      if (!entry.permalink.includes('/articles/')) continue;
      const { title, description = '', content = '', tags = [], permalink } = entry;
      const position = content.toLocaleLowerCase().indexOf(query);
      if (position < 0 && ![title, description, ...tags].some(value => value.toLocaleLowerCase().includes(query))) continue;

      const panel = document.createElement('article');
      panel.className = 'search-result-panel';
      const heading = document.createElement('h2');
      heading.className = 'post-list-title search-result-title';
      const titleLink = document.createElement('a');
      titleLink.href = permalink;
      highlight(titleLink, title, query);
      heading.append(titleLink);
      const summary = document.createElement('p');
      summary.className = 'post-list-summary';
      const snippet = position >= 0 ? content.slice(Math.max(0, position - 36), position + query.length + 64) : description;
      highlight(summary, snippet, query);
      panel.append(heading, summary);
      results.append(panel);
    }
    status.textContent = results.childElementCount ? '找到 ' + results.childElementCount + ' 篇文章' : '没有找到匹配的文章。';
  }
  field.addEventListener('input', render);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const url = new URL(location.href);
    if (field.value.trim()) url.searchParams.set('q', field.value.trim());
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    render();
  });
  render();
}

initialize().catch(() => { status.textContent = '暂时无法加载搜索索引。'; });

