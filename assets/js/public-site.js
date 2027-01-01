const frontShell = document.querySelector('#front-shell');
const sidebar = document.querySelector('#front-sidebar');
const sidebarToggle = sidebar.querySelector('button');
const sidebarContent = document.querySelector('#sidebar-content');
const navigationDrawer = document.querySelector('#site-mobile-drawer');
const themeToggle = document.querySelector('#theme-toggle');
function updateThemeToggleLabel() {
  const next = document.documentElement.dataset.theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式';
  themeToggle.setAttribute('aria-label', next);
  themeToggle.title = next;
}
updateThemeToggleLabel();
themeToggle.addEventListener('click', () => queueMicrotask(updateThemeToggleLabel));
document.querySelector('.site-menu-toggle').addEventListener('click', () => navigationDrawer.showModal());
matchMedia('(min-width: 768px)').addEventListener('change', event => {
  if (event.matches && navigationDrawer.open) navigationDrawer.close();
});

for (const group of document.querySelectorAll('.search-input-group')) {
  const field = group.querySelector('input');
  const clear = group.querySelector('.search-clear');
  const showClear = () => { clear.hidden = field.value.length === 0; };
  field.addEventListener('input', showClear);
  clear.addEventListener('click', () => {
    field.value = '';
    showClear();
    field.focus();
  });
  showClear();
}

function toggleSidebar(collapsed) {
  frontShell.classList.toggle('is-sidebar-collapsed', collapsed);
  sidebar.classList.toggle('is-collapsed', collapsed);
  sidebarContent.hidden = collapsed;
  sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
  sidebarToggle.setAttribute('aria-label', collapsed ? '展开侧边栏' : '收起侧边栏');
}

toggleSidebar(localStorage.getItem('front-sidebar-collapsed') === 'true');
sidebarToggle.addEventListener('click', () => {
  const collapsed = !sidebarContent.hidden;
  toggleSidebar(collapsed);
  localStorage.setItem('front-sidebar-collapsed', String(collapsed));
});

const progressDock = document.querySelector('.reading-progress-dock');
const readingContent = document.querySelector('.article-reading-content');
if (progressDock && readingContent) {
  const value = progressDock.querySelector('.reading-progress-dock-value');
  const tocEntries = [...document.querySelectorAll('.article-toc-link')].map(link => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  })).filter(entry => entry.heading);
  let currentEntry;
  for (const { link, heading } of tocEntries) {
    link.addEventListener('click', () => {
      for (let parent = heading.parentElement; parent; parent = parent.parentElement) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
      }
    });
  }
  let frame = 0;
  function updateProgress() {
    frame = 0;
    const { top, bottom, height } = readingContent.getBoundingClientRect();
    const fraction = height ? (innerHeight - top) / height : 0;
    const percent = Math.max(0, Math.min(100, Math.round(fraction * 100)));
    value.textContent = percent + '%';
    progressDock.dataset.visible = String(scrollY > 120);
    progressDock.dataset.nearFooter = String(bottom < innerHeight - 40);
    const nextEntry = tocEntries.findLast(({ heading }) => (
      heading.getClientRects().length && heading.getBoundingClientRect().top <= 110
    )) || tocEntries[0];
    if (nextEntry !== currentEntry) {
      currentEntry?.link.classList.remove('is-active');
      currentEntry?.link.removeAttribute('aria-current');
      nextEntry?.link.classList.add('is-active');
      nextEntry?.link.setAttribute('aria-current', 'location');
      currentEntry = nextEntry;
    }
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(updateProgress); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
}


