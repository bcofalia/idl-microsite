/**
 * IDL Microsite — Shared Footer
 * Injects footer into #footer-placeholder.
 */
(function () {
  const placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;

  const year = new Date().getFullYear();

  placeholder.innerHTML = `
<footer class="bg-[#0d0d0d] border-t border-white/10 py-16 px-8 md:px-16 lg:px-32" role="contentinfo">
  <div class="max-w-7xl mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

      <!-- Brand -->
      <div class="md:col-span-2">
        <a href="index.html" class="inline-block mb-4" aria-label="IDL home">
          <img src="assets/img/idl-logo.svg" alt="IDL UOx" width="100" height="60" class="h-10 w-auto brightness-0 invert opacity-80">
        </a>
        <p class="font-sans text-[14px] text-white/50 leading-[1.7] max-w-xs font-light mt-3">
          Mapúa Institute for Digital Learning — delivering world-class, fully online undergraduate degrees through the UOx framework.
        </p>
        <p class="font-mono text-[11px] text-white/30 mt-4">CHED ODeL Recognized · Wharton Gold Award</p>
      </div>

      <!-- Programs -->
      <div>
        <h3 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Programs</h3>
        <ul class="space-y-2">
          <li><a href="program_ba_multimedia_arts.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">BA Multimedia Arts</a></li>
          <li><a href="program_bs_business_administration.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">BS Business Administration</a></li>
          <li><a href="program_bs_computer_engineering.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">BS Computer Engineering</a></li>
          <li><a href="program_bs_computer_science.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">BS Computer Science</a></li>
          <li><a href="program_bs_data_science.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">BS Data Science</a></li>
          <li><a href="programs.html" class="font-sans text-[13px] text-[#dcb360] hover:text-white transition-colors italic">View all 9 programs →</a></li>
        </ul>
      </div>

      <!-- Site links -->
      <div>
        <h3 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 mb-4">Explore</h3>
        <ul class="space-y-2">
          <li><a href="uox_engine.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">The UOX Engine</a></li>
          <li><a href="student_success.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">Student Success</a></li>
          <li><a href="faq.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">FAQ</a></li>
          <li><a href="admissions.html" class="font-sans text-[13px] text-white/60 hover:text-[#dcb360] transition-colors">Admissions</a></li>
          <li><a href="https://admissions.mapua.edu.ph/" target="_blank" rel="noopener noreferrer" class="font-sans text-[13px] text-[#dcb360] hover:text-white transition-colors">Apply Now ↗</a></li>
        </ul>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="font-mono text-[11px] text-white/30">
        &copy; ${year} Mapúa University · Institute for Digital Learning. All rights reserved.
      </p>
      <div class="flex items-center gap-6">
        <a href="https://mapua.edu.ph" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] text-white/30 hover:text-white/60 transition-colors tracking-widest uppercase">mapua.edu.ph ↗</a>
      </div>
    </div>
  </div>
</footer>
`;
})();
