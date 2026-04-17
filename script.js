/* Kevin's Auto Repair — Custom Interactions */

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Smooth anchor scroll (account for sticky nav offset)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length <= 1) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const nav = document.querySelector('nav.sticky');
        const offset = nav ? nav.getBoundingClientRect().height + 12 : 0;
        const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // Re-render Lucide after any dynamic toggles (e.g. mobile menu)
  document.addEventListener('alpine:initialized', () => {
    if (typeof lucide !== 'undefined') lucide.createIcons();
  });
});

// Refresh icons when Alpine toggles mobile menu (handles x-show swaps)
document.addEventListener('click', () => {
  setTimeout(() => {
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }, 50);
});
