/**
 * IDL Microsite — Shared Navigation
 * Injects nav into #nav-placeholder. Pages set data-nav-theme="light|dark"
 * and data-nav-fixed="true" on the placeholder to control appearance.
 */
(function () {
  const placeholder = document.getElementById('nav-placeholder');
  if (!placeholder) return;

  const theme = placeholder.dataset.navTheme || 'light';
  const isFixed = placeholder.dataset.navFixed === 'true';

  const isDark = theme === 'dark';

  // Active-page detection
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  function activeClass(href) {
    return currentPage === href ? 'text-[#dcb360]' : '';
  }
  function programsActive() {
    return currentPage.startsWith('program_') ? 'text-[#dcb360]' : '';
  }

  // Program list
  const programs = [
    ['program_ba_multimedia_arts.html', 'BA Multimedia Arts'],
    ['program_bs_business_administration.html', 'BS Business Administration'],
    ['program_bs_computer_engineering.html', 'BS Computer Engineering'],
    ['program_bs_computer_science.html', 'BS Computer Science'],
    ['program_bs_data_science.html', 'BS Data Science'],
    ['program_bs_electrical_engineering.html', 'BS Electrical Engineering'],
    ['program_bs_electronics_engineering.html', 'BS Electronics Engineering'],
    ['program_bs_industrial_engineering.html', 'BS Industrial Engineering'],
    ['program_bs_information_technology.html', 'BS Information Technology'],
  ];

  // Dropdown item style
  const ddLink = isDark
    ? 'px-6 py-3 hover:bg-white/5 hover:text-[#dcb360] text-white/80 transition-colors normal-case tracking-normal font-sans text-[14px] font-medium border-b border-white/5 last:border-0 block w-full whitespace-nowrap'
    : 'px-6 py-3 hover:bg-[#f6f4ed] hover:text-[#A62D38] text-[#1a1a1a] transition-colors normal-case tracking-normal font-sans text-[14px] font-medium border-b border-[#e5e0d3]/50 last:border-0 block w-full whitespace-nowrap';

  const ddContainer = isDark
    ? 'bg-[#1a1a1a] border border-white/10 shadow-2xl rounded-sm py-2 flex flex-col min-w-[280px]'
    : 'bg-white border border-[#e5e0d3] shadow-xl rounded-sm py-2 flex flex-col min-w-[280px]';

  const programLinks = programs
    .map(([href, label]) => `<a href="${href}" class="${ddLink} ${currentPage === href ? 'text-[#dcb360]' : ''}">${label}</a>`)
    .join('');

  const navClass = isFixed
    ? 'fixed top-0 left-0 right-0 z-50 px-8 md:px-16 lg:px-32 py-5 transition-all duration-300 bg-transparent border-b border-transparent'
    : 'absolute top-0 left-0 right-0 z-30 px-8 md:px-16 lg:px-32 py-7';

  const applyNowUrl = 'https://admissions.mapua.edu.ph/';

  placeholder.innerHTML = `
<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#dcb360] focus:text-[#1a1a1a] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:rounded">Skip to content</a>

<nav id="main-nav" class="${navClass}" aria-label="Main navigation">
  <div class="max-w-7xl mx-auto flex items-center">

    <!-- Logos -->
    <div class="flex items-center gap-5 shrink-0">
      <a href="https://mapua.edu.ph" target="_blank" rel="noopener noreferrer" class="flex-shrink-0" aria-label="Mapúa University website">
        <img src="assets/img/mapua-logo.webp" alt="Mapúa University" width="80" height="48" class="h-12 w-auto object-contain transition-all duration-300 brightness-0 invert hover:opacity-80">
      </a>
      <div class="h-8 w-px bg-white/30 transition-all duration-300" aria-hidden="true"></div>
      <a href="index.html" class="flex-shrink-0" aria-label="IDL UOx home">
        <img src="assets/img/idl-logo.svg" alt="IDL UOx" width="80" height="48" class="h-12 w-auto object-contain transition-all duration-300 brightness-0 invert hover:opacity-80">
      </a>
    </div>

    <!-- Desktop links -->
    <div class="hidden md:flex items-center gap-10 ml-auto mr-12 font-mono text-[11px] tracking-[0.25em] uppercase text-white/80 font-medium">

      <!-- Programs dropdown -->
      <div class="group relative">
        <a href="programs.html" class="hover:text-white transition-colors duration-300 flex items-center gap-2 py-4 relative after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#dcb360] group-hover:after:w-full after:transition-all after:duration-300 ${programsActive()}">
          Programs <i class="fa-solid fa-chevron-down text-[8px] opacity-70 group-hover:rotate-180 transition-transform duration-300" aria-hidden="true"></i>
        </a>
        <div class="absolute left-0 top-[100%] pt-2 opacity-0 translate-y-3 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-500 ease-out origin-top" role="menu">
          <div class="${ddContainer}">
            ${programLinks}
          </div>
        </div>
      </div>

      <a href="uox_engine.html" class="hover:text-white transition-colors duration-300 relative py-4 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#dcb360] hover:after:w-full after:transition-all after:duration-300 ${activeClass('uox_engine.html')}">UOX Engine</a>
      <a href="student_success.html" class="hover:text-white transition-colors duration-300 relative py-4 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#dcb360] hover:after:w-full after:transition-all after:duration-300 ${activeClass('student_success.html')}">Student Success</a>
      <a href="faq.html" class="hover:text-white transition-colors duration-300 relative py-4 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#dcb360] hover:after:w-full after:transition-all after:duration-300 ${activeClass('faq.html')}">FAQ</a>
      <a href="admissions.html" class="hover:text-white transition-colors duration-300 relative py-4 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#dcb360] hover:after:w-full after:transition-all after:duration-300 ${activeClass('admissions.html')}">Admissions</a>
    </div>

    <!-- Apply Now button + hamburger -->
    <div class="shrink-0 flex items-center gap-4">
      <a href="${applyNowUrl}" target="_blank" rel="noopener noreferrer" class="hidden md:inline-block font-mono text-[11px] tracking-[0.25em] uppercase text-white border border-[#dcb360]/60 hover:border-[#dcb360] hover:bg-[#dcb360]/10 transition-all duration-300 hover:-translate-y-0.5 px-5 py-2.5">Apply Now</a>

      <!-- Hamburger (mobile only) -->
      <button id="mobile-menu-btn" class="md:hidden text-white p-2 focus:outline-none" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation menu">
        <svg id="hamburger-icon" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg id="close-icon" class="w-6 h-6 hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  </div>

  <!-- Mobile menu -->
  <div id="mobile-menu" class="hidden md:hidden bg-[#121212]/95 backdrop-blur-md border-t border-white/10 mt-4 pb-6">
    <div class="max-w-7xl mx-auto px-0 flex flex-col">
      <div class="border-b border-white/10 py-3">
        <span class="font-mono text-[10px] tracking-[0.25em] uppercase text-white/40 px-4">Programs</span>
        ${programs.map(([href, label]) => `<a href="${href}" class="block px-4 py-2.5 font-sans text-[14px] text-white/80 hover:text-[#dcb360] transition-colors ${currentPage === href ? 'text-[#dcb360]' : ''}">${label}</a>`).join('')}
        <a href="programs.html" class="block px-4 py-2.5 font-sans text-[14px] text-white/50 hover:text-[#dcb360] transition-colors italic">View all programs →</a>
      </div>
      <a href="uox_engine.html" class="block px-4 py-3 font-mono text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#dcb360] border-b border-white/10 ${activeClass('uox_engine.html')}">UOX Engine</a>
      <a href="student_success.html" class="block px-4 py-3 font-mono text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#dcb360] border-b border-white/10 ${activeClass('student_success.html')}">Student Success</a>
      <a href="faq.html" class="block px-4 py-3 font-mono text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#dcb360] border-b border-white/10 ${activeClass('faq.html')}">FAQ</a>
      <a href="admissions.html" class="block px-4 py-3 font-mono text-[11px] tracking-[0.2em] uppercase text-white/80 hover:text-[#dcb360] border-b border-white/10 ${activeClass('admissions.html')}">Admissions</a>
      <a href="${applyNowUrl}" target="_blank" rel="noopener noreferrer" class="mx-4 mt-4 text-center font-mono text-[11px] tracking-[0.25em] uppercase text-white border border-[#dcb360]/60 hover:border-[#dcb360] hover:bg-[#dcb360]/10 transition-all duration-300 px-5 py-3 block">Apply Now</a>
    </div>
  </div>
</nav>
`;

  // Mobile menu toggle
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  btn.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', isOpen);
    hamburgerIcon.classList.toggle('hidden', !isOpen);
    closeIcon.classList.toggle('hidden', isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });

  // Scroll-based nav background (for fixed navs)
  if (isFixed) {
    const nav = document.getElementById('main-nav');
    function onScroll() {
      if (window.scrollY > 60) {
        nav.classList.add('bg-[#0d0d0d]/95', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-4');
        nav.classList.remove('py-5', 'bg-transparent', 'border-transparent');
      } else {
        nav.classList.remove('bg-[#0d0d0d]/95', 'backdrop-blur-md', 'border-white/10', 'py-4');
        nav.classList.add('py-5', 'bg-transparent', 'border-transparent');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
