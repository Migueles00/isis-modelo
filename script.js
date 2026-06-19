/* ─── THEME TOGGLE ─── */
const html        = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('isis-theme', theme);
}
applyTheme(localStorage.getItem('isis-theme') || 'dark');
themeToggle.addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ─── NAVBAR scroll ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ─── PARTICLES ─── */
(function spawnParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 4 + 1;
    Object.assign(p.style, {
      position:     'absolute',
      width:        size + 'px',
      height:       size + 'px',
      borderRadius: '50%',
      background:   `rgba(${Math.random() > .5 ? '192,132,252' : '124,58,237'},${Math.random() * .6 + .2})`,
      left:         Math.random() * 100 + '%',
      top:          Math.random() * 100 + '%',
      animation:    `float ${Math.random() * 8 + 6}s ${Math.random() * 5}s ease-in-out infinite`,
    });
    container.appendChild(p);
  }
})();

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
  });
}, { threshold: .12 });
document.querySelectorAll(
  '.sobre-grid, .portfolio-card, .conquista-card, .post-card, .contato-grid, .section-header'
).forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statObserver.unobserve(e.target);
    }
  });
}, { threshold: .5 });
const statsRow = document.querySelector('.stats-row');
if (statsRow) statObserver.observe(statsRow);

/* ─── PORTFOLIO FILTER ─── */
document.querySelectorAll('.filter-btn:not([data-gfilter])').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn:not([data-gfilter])').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.portfolio-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
    });
  });
});

/* ─── PORTFOLIO MODAL ─── */
const modalData = [
  { title: 'Coleção Outono 2024',    desc: 'Um editorial sofisticado com peças da nova coleção outono/inverno, explorando texturas e volumes exclusivos.',   cat: 'Editorial', bg: 'linear-gradient(145deg,#1a0535,#4b0082,#7c3aed)' },
  { title: 'Fashion Week Jr. 2024',  desc: 'Presença marcante no maior desfile de moda infantojuvenil do país. Uma experiência inesquecível!',               cat: 'Passarela', bg: 'linear-gradient(145deg,#0d0d1a,#2d1b69,#5b21b6)' },
  { title: 'Campanha Verão 2025',    desc: 'Campanha publicitária para linha de moda praia, com looks coloridos e muito estilo.',                             cat: 'Comercial', bg: 'linear-gradient(145deg,#0f0520,#6b21a8,#a855f7)' },
  { title: 'Coleção Primavera 2025', desc: 'Editorial exclusivo celebrando as cores e a leveza da primavera com peças da nova estação.',                     cat: 'Editorial', bg: 'linear-gradient(145deg,#1e1b4b,#3730a3,#818cf8)' },
  { title: 'Campanha Marca Premium', desc: 'Campanha para marca nacional de roupas premium infantil, valorizando elegância e conforto.',                     cat: 'Comercial', bg: 'linear-gradient(145deg,#120a24,#5b21b6,#c084fc)' },
  { title: 'Gran Finale 2025',       desc: 'O encerramento grandioso do desfile anual, com looks exclusivos e uma performance incrível.',                    cat: 'Passarela', bg: 'linear-gradient(145deg,#0c0622,#4c1d95,#8b5cf6)' },
];
function openModal(index) {
  const data = modalData[index];
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-desc').textContent  = data.desc;
  document.getElementById('modal-cat').textContent   = data.cat;
  const img = document.getElementById('modal-img');
  img.style.background = data.bg;
  document.getElementById('modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('modal-overlay').classList.contains('active')) closeModal();
});

/* ─── FORM SUBMIT ─── */
function submitForm(e) {
  e.preventDefault();
  const success = document.getElementById('form-success');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => { success.style.display = 'none'; }, 5000);
}

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ═══════════════════════════════════════════════════════════════
   ADMIN AUTH
═══════════════════════════════════════════════════════════════ */
const ADMIN_PASSWORD = 'isis2026';
let isAdmin = sessionStorage.getItem('isis-admin') === '1';

const adminTrigger   = document.getElementById('admin-trigger');
const adminOverlay   = document.getElementById('admin-overlay');
const adminPassInput = document.getElementById('admin-pass-input');
const adminError     = document.getElementById('admin-error');
const adminBadge     = document.getElementById('admin-badge');

function applyAdminUI() {
  if (isAdmin) {
    adminTrigger.classList.add('active');
    document.getElementById('story-add-item').style.display = 'flex';
  } else {
    adminTrigger.classList.remove('active');
    document.getElementById('story-add-item').style.display = 'none';
  }
  renderStoriesBar();
}

function openAdminModal() {
  adminPassInput.value = '';
  adminError.textContent = '';
  adminOverlay.classList.add('active');
  setTimeout(() => adminPassInput.focus(), 200);
}
function closeAdminModal() {
  adminOverlay.classList.remove('active');
}

adminTrigger.addEventListener('click', () => {
  if (isAdmin) {
    isAdmin = false;
    sessionStorage.removeItem('isis-admin');
    applyAdminUI();
  } else {
    openAdminModal();
  }
});
document.getElementById('admin-cancel').addEventListener('click', closeAdminModal);
document.getElementById('admin-submit').addEventListener('click', () => {
  if (adminPassInput.value === ADMIN_PASSWORD) {
    isAdmin = true;
    sessionStorage.setItem('isis-admin', '1');
    closeAdminModal();
    applyAdminUI();
  } else {
    adminError.textContent = 'Senha incorreta. Tente novamente.';
    adminPassInput.value = '';
    adminPassInput.focus();
  }
});
adminPassInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('admin-submit').click();
  if (e.key === 'Escape') closeAdminModal();
});

/* toggle mostrar/ocultar senha */
document.getElementById('admin-pass-toggle').addEventListener('click', () => {
  const t = adminPassInput.type === 'password' ? 'text' : 'password';
  adminPassInput.type = t;
});

/* ═══════════════════════════════════════════════════════════════
   STORIES
═══════════════════════════════════════════════════════════════ */
const STORY_TTL = 24 * 60 * 60 * 1000; // 24h

const STORY_BG_PRESETS = [
  'linear-gradient(135deg,#1a0535,#7c3aed)',
  'linear-gradient(135deg,#4b0082,#c084fc)',
  'linear-gradient(135deg,#0d0d1a,#4c1d95)',
  'linear-gradient(135deg,#2d1b69,#9d5bf0)',
  'linear-gradient(135deg,#1e1b4b,#818cf8)',
  'linear-gradient(135deg,#0f0520,#a855f7)',
  'linear-gradient(135deg,#2d1b69,#ec4899)',
  'linear-gradient(135deg,#080810,#7c3aed,#c084fc)',
];

let stories = [];
let currentStoryIdx = 0;
let storyPaused     = false;
let storyAnimFrame  = null;
let storyElapsed    = 0;
let storyLastTs     = null;
let storyDuration   = 5000;

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'agora mesmo';
  if (m < 60) return m + 'm atrás';
  const h = Math.floor(m / 60);
  if (h < 24) return h + 'h atrás';
  return Math.floor(h / 24) + 'd atrás';
}

function saveStories() {
  try { localStorage.setItem('isis-stories', JSON.stringify(stories)); } catch (_) {}
}
function loadStories() {
  try {
    const raw = JSON.parse(localStorage.getItem('isis-stories') || '[]');
    stories = raw.filter(s => Date.now() - s.createdAt < STORY_TTL);
    saveStories();
  } catch (_) { stories = []; }
}

function renderStoriesBar() {
  const track   = document.getElementById('stories-track');
  const section = document.getElementById('stories-section');
  track.innerHTML = '';

  stories.forEach((story, i) => {
    const item = document.createElement('div');
    item.className = 'story-item';

    const ringWrap = document.createElement('div');
    ringWrap.className = 'story-ring-wrap' + (story.seen ? ' seen' : '');

    const inner = document.createElement('div');
    inner.className = 'story-thumb-inner';
    if (story.type === 'image') {
      inner.style.backgroundImage = `url('${story.src}')`;
    } else {
      inner.style.background = story.bg;
      if (story.emoji) inner.textContent = story.emoji;
    }

    ringWrap.appendChild(inner);
    item.appendChild(ringWrap);

    const label = document.createElement('span');
    label.className = 'story-label';
    label.textContent = timeAgo(story.createdAt);
    item.appendChild(label);

    if (isAdmin) {
      const del = document.createElement('button');
      del.className = 'story-item-del';
      del.textContent = '×';
      del.title = 'Excluir story';
      del.addEventListener('click', e => { e.stopPropagation(); deleteStory(story.id); });
      item.appendChild(del);
    }

    item.addEventListener('click', () => openStoryViewer(i));
    track.appendChild(item);
  });

  section.style.display = (stories.length > 0 || isAdmin) ? '' : 'none';
}

function deleteStory(id) {
  stories = stories.filter(s => s.id !== id);
  saveStories();
  renderStoriesBar();
  if (document.getElementById('story-viewer').classList.contains('active')) closeStoryViewer();
}

/* ── Story Viewer ── */
function openStoryViewer(idx) {
  currentStoryIdx = idx;
  document.getElementById('story-viewer').classList.add('active');
  document.body.style.overflow = 'hidden';
  buildProgressBars();
  showStory(currentStoryIdx);
}

function showStory(idx) {
  if (idx < 0 || idx >= stories.length) { closeStoryViewer(); return; }
  currentStoryIdx = idx;
  stories[idx].seen = true;
  saveStories();
  renderStoriesBar();

  const story       = stories[idx];
  const img         = document.getElementById('story-viewer-img');
  const textLayer   = document.getElementById('story-text-layer');
  const content     = document.getElementById('story-viewer-content');
  const capBar      = document.getElementById('story-caption-bar');
  const capEl       = document.getElementById('story-viewer-caption');

  if (story.type === 'image') {
    content.style.background = '#000';
    img.src = story.src;
    img.style.display = 'block';
    textLayer.style.display = 'none';
  } else {
    content.style.background = story.bg;
    img.style.display = 'none';
    textLayer.style.display = 'flex';
    textLayer.innerHTML = `
      ${story.emoji ? `<span class="story-text-emoji">${story.emoji}</span>` : ''}
      <p style="color:${story.textColor || '#fff'}">${story.text || ''}</p>
    `;
  }

  document.getElementById('story-viewer-time').textContent = timeAgo(story.createdAt);
  capEl.textContent   = story.caption || '';
  capBar.style.display = story.caption ? '' : 'none';

  storyDuration = story.duration || 5000;
  startStoryProgress(idx);
}

function buildProgressBars() {
  const container = document.getElementById('story-progress-bars');
  container.innerHTML = '';
  stories.forEach((_, i) => {
    const seg  = document.createElement('div');
    seg.className = 'story-progress-seg';
    const fill = document.createElement('div');
    fill.className = 'story-progress-fill';
    fill.id = 'spf-' + i;
    seg.appendChild(fill);
    container.appendChild(seg);
  });
}

function startStoryProgress(idx) {
  cancelAnimationFrame(storyAnimFrame);
  storyElapsed = 0;
  storyLastTs  = null;
  storyPaused  = false;

  document.querySelectorAll('.story-progress-fill').forEach((el, i) => {
    el.style.width = i < idx ? '100%' : '0%';
  });

  const fill = document.getElementById('spf-' + idx);
  if (!fill) return;

  function tick(ts) {
    if (!storyLastTs) storyLastTs = ts;
    if (!storyPaused) storyElapsed += ts - storyLastTs;
    storyLastTs = ts;
    const pct = Math.min(storyElapsed / storyDuration * 100, 100);
    fill.style.width = pct + '%';
    if (pct < 100) {
      storyAnimFrame = requestAnimationFrame(tick);
    } else {
      storyNext();
    }
  }
  storyAnimFrame = requestAnimationFrame(tick);
}

function storyNext() {
  if (currentStoryIdx < stories.length - 1) showStory(currentStoryIdx + 1);
  else closeStoryViewer();
}
function storyPrev() {
  if (currentStoryIdx > 0) showStory(currentStoryIdx - 1);
  else { storyElapsed = 0; }
}
function closeStoryViewer() {
  cancelAnimationFrame(storyAnimFrame);
  document.getElementById('story-viewer').classList.remove('active');
  document.body.style.overflow = '';
}

/* hold to pause */
let holdTimer = null;
const storyViewerEl = document.getElementById('story-viewer');
storyViewerEl.addEventListener('pointerdown', () => {
  holdTimer = setTimeout(() => { storyPaused = true; }, 150);
});
storyViewerEl.addEventListener('pointerup', () => {
  clearTimeout(holdTimer);
  if (storyPaused) { storyPaused = false; storyLastTs = null; }
});
storyViewerEl.addEventListener('pointercancel', () => {
  clearTimeout(holdTimer); storyPaused = false;
});

/* tap zones */
document.getElementById('story-tap-prev').addEventListener('click', storyPrev);
document.getElementById('story-tap-next').addEventListener('click', storyNext);
document.getElementById('story-viewer-close').addEventListener('click', closeStoryViewer);

document.addEventListener('keydown', e => {
  if (!document.getElementById('story-viewer').classList.contains('active')) return;
  if (e.key === 'ArrowLeft')  storyPrev();
  if (e.key === 'ArrowRight') storyNext();
  if (e.key === 'Escape')     closeStoryViewer();
});

/* ── Story Creator ── */
let creatorSelectedBg    = STORY_BG_PRESETS[0];
let creatorSelectedEmoji = '✨';
let creatorImageData     = null;
let creatorActiveTab     = 'foto';

function openCreator() {
  document.getElementById('story-creator').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCreator() {
  document.getElementById('story-creator').classList.remove('active');
  document.body.style.overflow = '';
  resetCreator();
}

function resetCreator() {
  creatorImageData     = null;
  creatorActiveTab     = 'foto';
  creatorSelectedEmoji = '✨';
  creatorSelectedBg    = STORY_BG_PRESETS[0];
  document.getElementById('creator-file').value        = '';
  document.getElementById('creator-preview').style.display = 'none';
  document.getElementById('creator-preview').src       = '';
  document.getElementById('creator-drop-inner').style.display = 'flex';
  document.getElementById('creator-drop').classList.remove('has-image');
  document.getElementById('creator-text').value        = '';
  document.getElementById('creator-caption').value     = '';
  document.querySelector('input[name="dur"][value="5000"]').checked = true;
  switchCreatorTab('foto');
  document.querySelectorAll('.emoji-opt').forEach(b => b.classList.toggle('active', b.dataset.emoji === '✨'));
  document.querySelectorAll('.bg-preset').forEach((b, i) => b.classList.toggle('active', i === 0));
}

function switchCreatorTab(tab) {
  creatorActiveTab = tab;
  document.querySelectorAll('.creator-tab').forEach(b => b.classList.toggle('active', b.dataset.ctab === tab));
  document.getElementById('creator-foto-panel').style.display  = tab === 'foto'  ? '' : 'none';
  document.getElementById('creator-texto-panel').style.display = tab === 'texto' ? '' : 'none';
}

document.querySelectorAll('.creator-tab').forEach(btn => {
  btn.addEventListener('click', () => switchCreatorTab(btn.dataset.ctab));
});

/* build bg presets */
(function buildBgPresets() {
  const grid = document.getElementById('creator-bg-grid');
  STORY_BG_PRESETS.forEach((bg, i) => {
    const btn = document.createElement('button');
    btn.className = 'bg-preset' + (i === 0 ? ' active' : '');
    btn.style.background = bg;
    btn.title = 'Fundo ' + (i + 1);
    btn.addEventListener('click', () => {
      creatorSelectedBg = bg;
      document.querySelectorAll('.bg-preset').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
    grid.appendChild(btn);
  });
})();

/* emoji opts */
document.querySelectorAll('.emoji-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    creatorSelectedEmoji = btn.dataset.emoji;
    document.querySelectorAll('.emoji-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* creator file input / drag-drop */
const creatorDrop  = document.getElementById('creator-drop');
const creatorFile  = document.getElementById('creator-file');
const creatorPrev  = document.getElementById('creator-preview');
const creatorInner = document.getElementById('creator-drop-inner');

function handleCreatorImage(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = e => {
    creatorImageData = e.target.result;
    creatorPrev.src = creatorImageData;
    creatorPrev.style.display = 'block';
    creatorInner.style.display = 'none';
    creatorDrop.classList.add('has-image');
  };
  reader.readAsDataURL(file);
}

creatorDrop.addEventListener('click', () => creatorFile.click());
creatorFile.addEventListener('change', () => handleCreatorImage(creatorFile.files[0]));
creatorDrop.addEventListener('dragover',  e => { e.preventDefault(); creatorDrop.style.borderColor = '#c084fc'; });
creatorDrop.addEventListener('dragleave', () => { creatorDrop.style.borderColor = ''; });
creatorDrop.addEventListener('drop', e => {
  e.preventDefault();
  creatorDrop.style.borderColor = '';
  handleCreatorImage(e.dataTransfer.files[0]);
});

document.getElementById('creator-close').addEventListener('click', closeCreator);
document.getElementById('story-creator').addEventListener('click', e => {
  if (e.target === document.getElementById('story-creator')) closeCreator();
});

/* publish story */
document.getElementById('creator-publish').addEventListener('click', () => {
  const caption  = document.getElementById('creator-caption').value.trim();
  const duration = parseInt(document.querySelector('input[name="dur"]:checked').value);

  if (creatorActiveTab === 'foto') {
    if (!creatorImageData) { alert('Selecione uma imagem para a story.'); return; }
    stories.unshift({ id: Date.now(), type: 'image', src: creatorImageData, caption, duration, seen: false, createdAt: Date.now() });
  } else {
    const text = document.getElementById('creator-text').value.trim();
    if (!text) { alert('Escreva um texto para a story.'); return; }
    stories.unshift({ id: Date.now(), type: 'text', text, textColor: '#ffffff', emoji: creatorSelectedEmoji, bg: creatorSelectedBg, caption, duration, seen: false, createdAt: Date.now() });
  }
  saveStories();
  renderStoriesBar();
  closeCreator();
});

/* add story btn */
document.getElementById('story-add-btn').addEventListener('click', openCreator);

/* ═══════════════════════════════════════════════════════════════
   GALLERY
═══════════════════════════════════════════════════════════════ */
let galleryPhotos   = [];
let currentLbIndex  = 0;
let currentGFilter  = 'all';
let filteredPhotos  = [];
let editingPhotoId  = null;

function saveGallery() {
  try { localStorage.setItem('isis-gallery', JSON.stringify(galleryPhotos)); } catch (_) {}
}
function loadGallery() {
  try { galleryPhotos = JSON.parse(localStorage.getItem('isis-gallery') || '[]'); } catch (_) { galleryPhotos = []; }
}

/* render gallery grid */
function renderGallery(filter) {
  if (filter !== undefined) currentGFilter = filter;
  filteredPhotos = currentGFilter === 'all'
    ? [...galleryPhotos]
    : galleryPhotos.filter(p => p.category === currentGFilter);

  const grid  = document.getElementById('gallery-grid');
  const empty = document.getElementById('gallery-empty');
  const meta  = document.getElementById('gallery-meta');

  grid.innerHTML = '';
  if (filteredPhotos.length === 0) {
    empty.style.display = 'block';
    meta.textContent = '';
    return;
  }
  empty.style.display = 'none';
  meta.textContent = `${filteredPhotos.length} foto${filteredPhotos.length !== 1 ? 's' : ''}`;

  filteredPhotos.forEach((photo, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.animationDelay = (idx * 0.04) + 's';
    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption || ''}" loading="lazy" />
      <div class="gallery-item-overlay">
        <p class="gallery-item-caption">${photo.caption || ''}</p>
        <div class="gallery-item-footer">
          <span class="gallery-item-cat">${photo.category}</span>
          <div style="display:flex;gap:.4rem">
            <button class="gallery-item-edit" data-id="${photo.id}" title="Editar legenda">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="gallery-item-del" data-id="${photo.id}" title="Excluir">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
            </button>
          </div>
        </div>
      </div>`;

    item.addEventListener('click', e => {
      if (!e.target.closest('button')) openLightbox(idx);
    });
    item.querySelector('.gallery-item-edit').addEventListener('click', e => {
      e.stopPropagation();
      openEditCaption(photo.id);
    });
    item.querySelector('.gallery-item-del').addEventListener('click', e => {
      e.stopPropagation();
      deletePhoto(photo.id);
    });
    grid.appendChild(item);
  });
}

/* add photos */
function addPhotos(files) {
  const caption  = document.getElementById('gallery-caption').value.trim();
  const category = document.getElementById('gallery-category').value;
  const total    = files.length;
  let   done     = 0;

  Array.from(files).forEach(file => {
    if (!file.type.startsWith('image/')) { done++; return; }
    const reader = new FileReader();
    reader.onload = e => {
      galleryPhotos.unshift({ id: Date.now() + Math.random(), src: e.target.result, caption, category, date: new Date().toLocaleDateString('pt-BR') });
      done++;
      if (done === total) { saveGallery(); renderGallery(); }
    };
    reader.readAsDataURL(file);
  });
  document.getElementById('gallery-caption').value = '';
}

/* delete photo */
function deletePhoto(id) {
  galleryPhotos = galleryPhotos.filter(p => p.id !== id);
  saveGallery();
  renderGallery();
  if (document.getElementById('gallery-lightbox').classList.contains('active')) closeLightbox();
}

/* drag & drop upload */
const dropZone  = document.getElementById('gallery-drop-zone');
const fileInput = document.getElementById('gallery-file-input');
const trigger   = document.getElementById('upload-trigger');

trigger.addEventListener('click', e => { e.stopPropagation(); fileInput.click(); });
dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover',  e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  if (e.dataTransfer.files.length) addPhotos(e.dataTransfer.files);
});
fileInput.addEventListener('change', () => { if (fileInput.files.length) addPhotos(fileInput.files); fileInput.value = ''; });

/* gallery filter buttons */
document.querySelectorAll('[data-gfilter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-gfilter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.gfilter);
  });
});

/* ── Lightbox ── */
function openLightbox(idx) {
  currentLbIndex = idx;
  updateLightbox();
  document.getElementById('gallery-lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('gallery-lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
function updateLightbox() {
  if (!filteredPhotos.length) { closeLightbox(); return; }
  const photo = filteredPhotos[currentLbIndex];
  document.getElementById('lb-img').src            = photo.src;
  document.getElementById('lb-caption').textContent = photo.caption || '';
  document.getElementById('lb-cat').textContent     = photo.category;
  document.getElementById('lb-counter').textContent = `${currentLbIndex + 1} / ${filteredPhotos.length}`;
}
function lbPrev() { currentLbIndex = (currentLbIndex - 1 + filteredPhotos.length) % filteredPhotos.length; updateLightbox(); }
function lbNext() { currentLbIndex = (currentLbIndex + 1) % filteredPhotos.length; updateLightbox(); }

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', lbPrev);
document.getElementById('lb-next').addEventListener('click', lbNext);
document.getElementById('gallery-lightbox').addEventListener('click', e => {
  if (e.target === document.getElementById('gallery-lightbox')) closeLightbox();
});
document.getElementById('lb-del').addEventListener('click', () => {
  if (filteredPhotos[currentLbIndex]) deletePhoto(filteredPhotos[currentLbIndex].id);
});
document.getElementById('lb-edit').addEventListener('click', () => {
  if (filteredPhotos[currentLbIndex]) openEditCaption(filteredPhotos[currentLbIndex].id);
});

document.addEventListener('keydown', e => {
  const lb = document.getElementById('gallery-lightbox');
  if (!lb.classList.contains('active')) return;
  if (e.key === 'ArrowLeft')  lbPrev();
  if (e.key === 'ArrowRight') lbNext();
  if (e.key === 'Escape')     closeLightbox();
});

/* ── Edit Caption ── */
function openEditCaption(id) {
  editingPhotoId = id;
  const photo = galleryPhotos.find(p => p.id === id);
  if (!photo) return;
  const input = document.getElementById('edit-caption-input');
  input.value = photo.caption || '';
  document.getElementById('edit-char-count').textContent = input.value.length;
  document.getElementById('edit-caption-overlay').classList.add('active');
  setTimeout(() => input.focus(), 200);
}
function closeEditCaption() {
  editingPhotoId = null;
  document.getElementById('edit-caption-overlay').classList.remove('active');
}
function saveEditCaption() {
  const newCaption = document.getElementById('edit-caption-input').value.trim();
  const photo = galleryPhotos.find(p => p.id === editingPhotoId);
  if (!photo) { closeEditCaption(); return; }
  photo.caption = newCaption;
  saveGallery();
  renderGallery();
  /* update lightbox caption live if open */
  if (document.getElementById('gallery-lightbox').classList.contains('active')) updateLightbox();
  closeEditCaption();
}

document.getElementById('edit-caption-cancel').addEventListener('click', closeEditCaption);
document.getElementById('edit-caption-save').addEventListener('click', saveEditCaption);
document.getElementById('edit-caption-input').addEventListener('input', function () {
  document.getElementById('edit-char-count').textContent = this.value.length;
});
document.getElementById('edit-caption-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') saveEditCaption();
  if (e.key === 'Escape') closeEditCaption();
});
document.getElementById('edit-caption-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('edit-caption-overlay')) closeEditCaption();
});

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */
loadStories();
loadGallery();
applyAdminUI();
renderGallery();
