// src/js/charLimit.js
const LIMITS = { title: 100, body: 5000, tags: 150 };

function wire(inputEl, counterEl, warnEl, limit) {
  const update = () => {
    const len = inputEl.value.length;
    const over = len > limit;
    const nearLimit = len > limit * 0.9;

    counterEl.textContent = `${len} / ${limit}`;
    counterEl.className = 'char-counter' + (over ? ' over' : nearLimit ? ' warn' : '');
    inputEl.classList.toggle('over-limit', over);
    warnEl.classList.toggle('show', over);
  };
  inputEl.addEventListener('input', update);
  update(); // init on page load / modal open
}

export function setupCharLimits(prefix = '') {
  // prefix = '' for main form, 'edit-' for modal
  const fields = ['title', 'body', 'tags'];
  fields.forEach(field => {
    const input = document.getElementById(`${prefix}${field}`);
    const counter = document.getElementById(`${prefix}${field}-counter`);
    const warn = document.getElementById(`${prefix}${field}-warn`);
    if (input && counter && warn) wire(input, counter, warn, LIMITS[field]);
  });
}

export function resetCounters(prefix = '') {
  ['title', 'body', 'tags'].forEach(field => {
    const input = document.getElementById(`${prefix}${field}`);
    const counter = document.getElementById(`${prefix}${field}-counter`);
    const warn = document.getElementById(`${prefix}${field}-warn`);
    if (!input || !counter || !warn) return;
    const limit = LIMITS[field];
    counter.textContent = `0 / ${limit}`;
    counter.className = 'char-counter';
    input.classList.remove('over-limit');
    warn.classList.remove('show');
  });
}

export function hasOverLimit(prefix = '') {
  return ['title', 'body', 'tags'].some(field => {
    const input = document.getElementById(`${prefix}${field}`);
    const limit = LIMITS[field];
    return input && input.value.length > limit;
  });
}