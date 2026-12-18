'use strict';

const menuButton = document.querySelector('[data-menu-button]');
const navigation = document.querySelector('[data-navigation]');
if (menuButton && navigation) {
  menuButton.addEventListener('click', function () {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navigation.classList.toggle('is-open', !open);
  });
  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const appSearch = document.querySelector('[data-app-search]');
const appCards = Array.from(document.querySelectorAll('[data-app-card]'));
const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
const emptyResult = document.querySelector('[data-empty-result]');
const resultCount = document.querySelector('[data-result-count]');
let selectedFilter = 'all';

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function filterApps() {
  const query = normalize(appSearch ? appSearch.value.trim() : '');
  let visible = 0;
  appCards.forEach(function (card) {
    const categoryMatches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
    const searchMatches = normalize(card.dataset.search).includes(query);
    card.hidden = !(categoryMatches && searchMatches);
    if (!card.hidden) visible += 1;
  });
  if (emptyResult) emptyResult.hidden = visible !== 0;
  if (resultCount) resultCount.textContent = visible + (visible === 1 ? ' proyecto' : ' proyectos');
}

if (appSearch) appSearch.addEventListener('input', filterApps);
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach(function (filter) {
      const active = filter === button;
      filter.setAttribute('aria-pressed', String(active));
      filter.classList.toggle('is-active', active);
    });
    filterApps();
  });
});
const resetSearch = document.querySelector('[data-reset-search]');
if (resetSearch) resetSearch.addEventListener('click', function () {
  if (appSearch) appSearch.value = '';
  selectedFilter = 'all';
  filterButtons.forEach(function (button) {
    const active = button.dataset.filter === 'all';
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  filterApps();
  if (appSearch) appSearch.focus();
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
  const track = gallery.querySelector('[data-gallery-track]');
  const controls = gallery.querySelector('[data-gallery-navigation]');
  const previous = gallery.querySelector('[data-gallery-prev]');
  const next = gallery.querySelector('[data-gallery-next]');
  if (!track || !controls || !previous || !next) return;

  function updateNavigation() {
    const remaining = track.scrollWidth - track.clientWidth;
    controls.hidden = remaining <= 2;
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= remaining - 2;
  }

  function moveGallery(direction) {
    const first = track.firstElementChild;
    if (!first) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = first.getBoundingClientRect().width + gap;
    const distance = Math.max(step, Math.floor(track.clientWidth / step) * step);
    track.scrollBy({ left: direction * distance, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  previous.addEventListener('click', function () { moveGallery(-1); });
  next.addEventListener('click', function () { moveGallery(1); });
  track.addEventListener('scroll', updateNavigation, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateNavigation).observe(track);
  } else {
    window.addEventListener('resize', updateNavigation);
  }
  updateNavigation();
});

const modal = document.querySelector('[data-image-dialog]');
if (modal && typeof modal.showModal === 'function') {
  const modalImage = modal.querySelector('img');
  const modalCaption = modal.querySelector('[data-dialog-caption]');
  const count = modal.querySelector('[data-dialog-count]');
  const previous = modal.querySelector('[data-dialog-prev]');
  const next = modal.querySelector('[data-dialog-next]');
  const triggers = Array.from(document.querySelectorAll('[data-enlarge]'));
  let current = 0;
  let opener = null;

  function showImage(index) {
    current = Math.max(0, Math.min(triggers.length - 1, index));
    const trigger = triggers[current];
    const image = trigger.querySelector('img');
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;
    if (image.width && image.height) {
      modalImage.width = Number(image.getAttribute('width')) || image.naturalWidth;
      modalImage.height = Number(image.getAttribute('height')) || image.naturalHeight;
    }
    modalCaption.textContent = trigger.dataset.caption || image.alt;
    if (count) count.textContent = (current + 1) + ' de ' + triggers.length;
    if (previous) previous.disabled = current === 0;
    if (next) next.disabled = current === triggers.length - 1;
  }

  triggers.forEach(function (trigger, index) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', function (event) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = trigger;
      showImage(index);
      document.documentElement.classList.add('has-image-dialog');
      modal.showModal();
    });
  });

  if (previous) previous.addEventListener('click', function () { showImage(current - 1); });
  if (next) next.addEventListener('click', function () { showImage(current + 1); });
  modal.querySelector('[data-close-dialog]').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('close', function () {
    document.documentElement.classList.remove('has-image-dialog');
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  });
  modal.addEventListener('keydown', function (event) {
    if (!previous || !next || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) {
      const bounds = modal.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
    }
  });
}

