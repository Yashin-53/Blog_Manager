// src/js/ui.js
import { getBlogs, deleteBlog, getAllTags } from './data.js';
import { parseMarkdown } from './markdown.js';

const fmt = (ts) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
let activeTag = null;

export function renderTagFilter(bar, onChange) {
  const tags = getAllTags();
  if (!tags.length) { bar.innerHTML = ''; return; }
  bar.innerHTML = `<button class="filter-chip${!activeTag ? ' active' : ''}" data-tag="">All</button>` +
    tags.map(t => `<button class="filter-chip${activeTag === t ? ' active' : ''}" data-tag="${t}">#${t}</button>`).join('');
  bar.onclick = e => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    activeTag = btn.dataset.tag || null;
    onChange();
  };
}

export function renderBlogList(container) {
  let blogs = getBlogs();
  if (activeTag) blogs = blogs.filter(b => (b.tags || []).includes(activeTag));

  document.getElementById('post-count').textContent = `${blogs.length} post${blogs.length !== 1 ? 's' : ''}`;

  if (!blogs.length) {
    container.innerHTML = `<div class="empty"><span>✦</span>${activeTag ? `No posts tagged #${activeTag}` : 'No posts yet. Write something.'}</div>`;
    return;
  }

  container.innerHTML = blogs.map(b => `
    <li data-id="${b.id}">
      <h3>${b.title}</h3>
      <div class="post-body">${parseMarkdown(b.body)}</div>
      <div class="post-meta">
        ${(b.tags || []).map(t => `<span class="post-tag" data-tag="${t}">#${t}</span>`).join('')}
        <time>${fmt(b.id)}</time>
      </div>
      <div class="card-actions">
        <button class="card-btn edit" data-id="${b.id}" title="Edit">✎</button>
        <button class="card-btn del" data-id="${b.id}" title="Delete">✕</button>
      </div>
    </li>`).join('');
}

export function bindListEvents(container, { onDelete, onEdit }) {
  container.addEventListener('click', e => {
    const del = e.target.closest('.del');
    const edit = e.target.closest('.edit');
    const tag = e.target.closest('.post-tag');
    if (del) onDelete(+del.dataset.id);
    if (edit) onEdit(+edit.dataset.id);
    if (tag) { activeTag = tag.dataset.tag; onDelete(-1); /* trigger re-render via same callback */ }
  });
}

export function setActiveTag(tag) { activeTag = tag; }
