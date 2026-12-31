(function () {
  'use strict';

  /* --- Nav: scroll shadow --- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* --- Nav: mobile hamburger toggle --- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  navToggle.addEventListener('click', function () {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* --- Scroll fade-in --- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-animate]').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    document.querySelectorAll('[data-animate]').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* --- GoatCounter click events (website only; the script may be blocked or still loading) --- */
  function track(name) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: name, title: name, event: true });
    }
  }

  document.querySelectorAll('a[href^="/demo/"]').forEach(function (a) {
    a.addEventListener('click', function () { track('click-demo'); });
  });
  document.querySelectorAll('a[href^="https://github.com/schadokar/"]').forEach(function (a) {
    a.addEventListener('click', function () { track('click-github'); });
  });
  document.querySelectorAll('a[href^="https://tally.so/"]').forEach(function (a) {
    a.addEventListener('click', function () { track('click-feedback'); });
  });

  /* --- Copy buttons on install commands --- */
  document.querySelectorAll('.cmd__copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cmd = btn.previousElementSibling.textContent;
      if (cmd.includes('install.sh')) track('copy-install-unix');
      if (cmd.includes('install.ps1')) track('copy-install-windows');
      navigator.clipboard.writeText(cmd).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
      });
    });
  });

  /* --- Sticky mobile CTA bar: show after hero, hide near #get-started --- */
  const mobileCta = document.getElementById('mobile-cta');
  const heroSection = document.getElementById('hero');
  const getStartedSection = document.getElementById('get-started');

  if (mobileCta && heroSection && getStartedSection) {
    const ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === heroSection) {
          mobileCta.classList.toggle('mobile-cta--visible', !entry.isIntersecting);
        }
        if (entry.target === getStartedSection) {
          if (entry.isIntersecting) mobileCta.classList.remove('mobile-cta--visible');
        }
      });
    }, { threshold: 0.1 });

    ctaObserver.observe(heroSection);
    ctaObserver.observe(getStartedSection);
  }
}());
