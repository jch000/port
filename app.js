const PAGES = [
  { id: 'home', href: 'index.html', label: '홈', title: 'About Me' },
  { id: 'experience', href: 'experience.html', label: '경험', title: 'Experience' },
  { id: 'projects', href: 'projects.html', label: '프로젝트', title: 'Projects' },
];
const page = PAGES.find((p) => p.id === document.body.dataset.page);

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lines = (list) => list.map(esc).join('<br>');
const newTab = (href, text, label = text) =>
  href ? `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(label)} (새 탭)">${esc(text)}</a>` : '';
const picture = (src, alt, cls) =>
  src ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}">` : `<div class="${cls} empty">${esc(alt)}</div>`;
const links = () =>
  PAGES.map((p) => `<a href="${p.href}"${p === page ? ' aria-current="page"' : ''}><span>${p.label}</span></a>`).join('');

const views = {
  home() {
    const p = DATA.profile;
    const row = (label, html) => `<div><dt>${label}</dt><dd>${html}</dd></div>`;
    return `
      <div class="hero">
        <div>
          <div class="eyebrow">HELLO, WORLD. / ABOUT ME</div>
          <h1 class="name">${esc(p.name)}</h1>
          <div class="name-en">${esc(p.nameEn)}</div>
          <div class="role">${esc(p.role)}</div>
        </div>
        ${p.photo ? picture(p.photo, '프로필 사진', 'photo') : ''}
      </div>
      <p class="intro">${lines(p.intro)}</p>
      <dl>
        ${row('EXPERIENCE', lines(p.experience))}
        ${row('EDUCATION', lines(p.education))}
        ${row('EMAIL', `${esc(p.email)} <button type="button" id="copy" aria-live="polite">복사</button>`)}
        ${row('GITHUB', newTab(p.github, p.github.replace('https://', '')))}
      </dl>
      <div class="actions">
        <a class="primary" href="${esc(p.resume)}" download="JangChaeHui_resume.pdf">이력서·자소서 PDF 다운로드 ↓</a>
        <a href="experience.html">경험 보기 →</a>
        <a href="projects.html">프로젝트 보기 →</a>
      </div>`;
  },

  experience: () => `
    <div class="eyebrow">경험</div>
    <h1>EXPERIENCE</h1>
    ${DATA.experience.map((group) => `
      <details${group.open ? ' open' : ''}>
        <summary>
          <h2>${esc(group.title)}</h2><span class="count">${group.items.length}개</span>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 6l5 5 5-5"/></svg>
        </summary>
        <ul>${group.items.map((item) => `
          <li>
            <div class="date">${esc(item.date)}</div>
            <div class="body">
              <h3>${esc(item.name)}</h3>
              <div class="sub">${esc(item.sub)}</div>
              ${item.text ? `<p>${esc(item.text)}</p>` : ''}
            </div>
          </li>`).join('')}
        </ul>
      </details>`).join('')}`,

  projects: () => `
    <div class="eyebrow">프로젝트</div>
    <h1>PROJECTS</h1>
    <ul class="cards">${DATA.projects.map((p) => `
      <li>
        ${picture(p.image, `${p.name} 화면`, 'shot')}
        <div class="card-body">
          <h2>${esc(p.name)}</h2>
          <div class="meta">${esc(p.meta)}</div>
          <p>${esc(p.text)}</p>
          <div class="tech">${esc(p.tech)}</div>
          <div class="links">${newTab(p.github, 'GitHub ↗', `${p.name} GitHub`)}${newTab(p.site, '사이트 보기 ↗', `${p.name} 사이트 보기`)}</div>
        </div>
      </li>`).join('')}
    </ul>`,
};

const icon = (d) => `<span><svg width="12" height="12" viewBox="0 0 12 12"><path d="${d}"/></svg></span>`;
document.body.insertAdjacentHTML('afterbegin', `
  <div class="desktop">
    <div class="window">
      <div class="titlebar"><span>${page.title}</span>
        <span class="controls" aria-hidden="true">${icon('M2 10h8')}${icon('M1.5 1.5h9v9h-9z')}${icon('M2 2l8 8M10 2l-8 8')}</span>
      </div>
      <nav class="tabs" aria-label="주 메뉴">${links()}</nav>
      <main>${views[page.id]()}</main>
      <div class="statusbar"><span>Ready</span><span>Portfolio · 2026</span></div>
    </div>
  </div>
  <nav class="taskbar" aria-label="작업 표시줄">${links()}<time id="clock"></time></nav>`);

const clock = document.getElementById('clock');
const tick = () => { clock.textContent = new Date().toTimeString().slice(0, 5); };
tick();
setInterval(tick, 1000);

const copy = document.getElementById('copy');
copy?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(DATA.profile.email);
    copy.textContent = '복사됨';
  } catch {
    copy.textContent = '복사 실패';
  }
  setTimeout(() => { copy.textContent = '복사'; }, 2000);
});
