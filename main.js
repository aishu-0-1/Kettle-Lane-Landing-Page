
import { HOURS, isOpen, statusText } from './hours.js';

const $ = (selector) => document.querySelector(selector);

const params = new URLSearchParams(location.search);
const now = params.has('now') ? new Date(params.get('now')) : new Date();

function showSign() {
  const sign = $('#status');

  try {
    sign.dataset.open = String(isOpen(HOURS, now));
    sign.textContent = statusText(HOURS, now);
  } catch (err) {
    sign.textContent = 'See the opening hours below';
    showProblem(err);
  }

  const today = $(`#hours-rows tr[data-day="${now.getDay()}"]`);

  if (today) {
    today.classList.add('today');

    const tag = document.createElement('span');
    tag.className = 'today-tag';
    tag.textContent = ' (today)';
    today.querySelector('th').append(tag);
  }
}

function setupMenu() {
  const button = $('.menu-button');
  const list = $('#site-nav');

  function setMenu(open) {
    button.setAttribute('aria-expanded', String(open));

    if (open) {
      $('#site-nav a').focus();
    }
  }

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    setMenu(!isExpanded);
  });

  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      button.focus();
    }
  });
}

let shownTodo = Infinity;

function showProblem(err) {
  const box = $('#todo-note');
  const todo = /^TODO (\d+)/.exec(err.message);

  if (todo && Number(todo[1]) > shownTodo) return;

  if (todo) shownTodo = Number(todo[1]);

  box.textContent = todo
    ? `${err.message}. Write it, save, and reload the page. node check.mjs shows what it must do.`
    : `Something went wrong: ${err.message}. Press F12 and open the Console to see where.`;

  box.hidden = false;
}

showSign();
setupMenu();

window.kettleLane = { now };
