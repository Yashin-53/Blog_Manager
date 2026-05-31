// src/main.js
import { addBlog, deleteBlog, updateBlog, getBlogs, getAllTags } from './js/data.js';
import { renderBlogList, renderTagFilter, bindListEvents, setActiveTag } from './js/ui.js';
import { setupCharLimits, hasOverLimit, resetCounters  } from './js/charLimit.js';


const form = document.getElementById('blog-form');
const blogList = document.getElementById('blog-list');
const tagFilterBar = document.getElementById('tag-filter-bar');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Modal
const overlay = document.getElementById('modal-overlay');
const editTitle = document.getElementById('edit-title');
const editBody = document.getElementById('edit-body');
const editTags = document.getElementById('edit-tags');
let editingId = null;

setupCharLimits('');

function refresh() {
  renderTagFilter(tagFilterBar, refresh);
  renderBlogList(blogList);
}

const parseTags = (str) => str.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);



// Add post
form.addEventListener('submit', e => {
  e.preventDefault();
  if (hasOverLimit('')) return;   // ← add this line

  const title = document.getElementById('title').value.trim();
  const body = document.getElementById('body').value.trim();
  const tags = parseTags(document.getElementById('tags').value);
  if (!title || !body) return;
  addBlog({ id: Date.now(), title, body, tags });
  form.reset();
  resetCounters('');   // ← add this
  refresh();
});

// Cancel edit mode
cancelBtn.addEventListener('click', () => {
  form.reset();
  submitBtn.querySelector('span').textContent = 'Publish Post';
  cancelBtn.style.display = 'none';
  editingId = null;
});

// List events: delete, edit, tag click
bindListEvents(blogList, {
  onDelete: (id) => {
    if (id !== -1) deleteBlog(id);
    refresh();
  },
  onEdit: (id) => {
    const blog = getBlogs().find(b => b.id === id);
    if (!blog) return;
    editingId = id;
    editTitle.value = blog.title;
    editBody.value = blog.body;
    editTags.value = (blog.tags || []).join(', ');
    overlay.style.display = 'flex';
    setupCharLimits('edit-');   // ← add this line
  }
});

// Save edit from modal
document.getElementById('save-edit-btn').addEventListener('click', () => {
  if (!editingId) return;
  if (hasOverLimit('edit-')) return;   // ← add this line

  const title = editTitle.value.trim();
  const body = editBody.value.trim();
  const tags = parseTags(editTags.value);
  if (!title || !body) return;
  updateBlog(editingId, { title, body, tags });
  overlay.style.display = 'none';
  editingId = null;
  refresh();
});

// Close modal
document.getElementById('close-modal-btn').addEventListener('click', () => {
  overlay.style.display = 'none';
  editingId = null;
});
overlay.addEventListener('click', e => { if (e.target === overlay) { overlay.style.display = 'none'; editingId = null; } });

refresh();
