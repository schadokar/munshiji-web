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

  /* --- Financial Pulse: "How it's calculated" expand --- */
  const fpBtn = document.querySelector('.fp-cta-btn');
  const fpDetails = document.getElementById('fp-calc-details');
  if (fpBtn && fpDetails) {
    fpBtn.addEventListener('click', function () {
      const open = fpDetails.hasAttribute('hidden');
      if (open) {
        fpDetails.removeAttribute('hidden');
      } else {
        fpDetails.setAttribute('hidden', '');
      }
      fpBtn.setAttribute('aria-expanded', String(open));
    });
  }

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

  /* --- Loops newsletter forms --- */
  function submitHandler(event) {
    event.preventDefault();
    var container = event.target.parentNode;
    var form = container.querySelector(".newsletter-form");
    var formInput = container.querySelector(".newsletter-form-input");
    var success = container.querySelector(".newsletter-success");
    var errorContainer = container.querySelector(".newsletter-error");
    var errorMessage = container.querySelector(".newsletter-error-message");
    var backButton = container.querySelector(".newsletter-back-button");
    var submitButton = container.querySelector(".newsletter-form-button");
    var loadingButton = container.querySelector(".newsletter-loading-button");

    const rateLimit = () => {
      errorContainer.style.display = "flex";
      errorMessage.innerText = "Too many signups, please try again in a little while";
      submitButton.style.display = "none";
      formInput.style.display = "none";
      backButton.style.display = "block";
    };

    var time = new Date();
    var timestamp = time.valueOf();
    var previousTimestamp = localStorage.getItem("loops-form-timestamp");
    if (previousTimestamp && Number(previousTimestamp) + 60000 > timestamp) {
      rateLimit();
      return;
    }
    localStorage.setItem("loops-form-timestamp", timestamp);

    submitButton.style.display = "none";
    loadingButton.style.display = "flex";

    var formBody = "userGroup=&mailingLists=cmody2h7w2j360ixpg3zpdobh&email=" + encodeURIComponent(formInput.value);

    fetch(event.target.action, {
      method: "POST",
      body: formBody,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    })
      .then((res) => [res.ok, res.json(), res])
      .then(([ok, dataPromise, res]) => {
        if (ok) {
          success.style.display = "flex";
          form.reset();
        } else {
          dataPromise.then(data => {
            errorContainer.style.display = "flex";
            errorMessage.innerText = data.message ? data.message : res.statusText;
          });
        }
      })
      .catch(error => {
        if (error.message === "Failed to fetch") { rateLimit(); return; }
        errorContainer.style.display = "flex";
        if (error.message) errorMessage.innerText = error.message;
        localStorage.setItem("loops-form-timestamp", '');
      })
      .finally(() => {
        formInput.style.display = "none";
        loadingButton.style.display = "none";
        backButton.style.display = "block";
      });
  }

  function resetFormHandler(event) {
    var container = event.target.parentNode;
    var formInput = container.querySelector(".newsletter-form-input");
    var success = container.querySelector(".newsletter-success");
    var errorContainer = container.querySelector(".newsletter-error");
    var errorMessage = container.querySelector(".newsletter-error-message");
    var backButton = container.querySelector(".newsletter-back-button");
    var submitButton = container.querySelector(".newsletter-form-button");
    success.style.display = "none";
    errorContainer.style.display = "none";
    errorMessage.innerText = "Oops! Something went wrong, please try again";
    backButton.style.display = "none";
    formInput.style.display = "";
    submitButton.style.display = "";
  }

  var formContainers = document.getElementsByClassName("newsletter-form-container");
  for (var i = 0; i < formContainers.length; i++) {
    var formContainer = formContainers[i];
    if (formContainer.classList.contains('newsletter-handlers-added')) continue;
    formContainer.querySelector(".newsletter-form").addEventListener("submit", submitHandler);
    formContainer.querySelector(".newsletter-back-button").addEventListener("click", resetFormHandler);
    formContainer.classList.add("newsletter-handlers-added");
  }

  /* --- Wealth Health Score: count-up animation --- */
  function animateScore(el, target, duration) {
    var start = 0;
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.firstChild.nodeValue = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.firstChild.nodeValue = target;
    }
    requestAnimationFrame(step);
  }

  var pulseScoreEl = document.querySelector('.pulse-score__number');
  if (pulseScoreEl) {
    var pulseScoreObserver = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        animateScore(pulseScoreEl, 74, 1200);
        pulseScoreObserver.disconnect();
      }
    }, { threshold: 0.5 });
    pulseScoreObserver.observe(pulseScoreEl);
  }

  /* --- Sticky mobile CTA bar: show after hero, hide near #early-access --- */
  const mobileCta = document.getElementById('mobile-cta');
  const heroSection = document.getElementById('hero');
  const earlyAccessSection = document.getElementById('early-access');

  if (mobileCta && heroSection && earlyAccessSection) {
    const ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === heroSection) {
          mobileCta.classList.toggle('mobile-cta--visible', !entry.isIntersecting);
        }
        if (entry.target === earlyAccessSection) {
          if (entry.isIntersecting) mobileCta.classList.remove('mobile-cta--visible');
        }
      });
    }, { threshold: 0.1 });

    ctaObserver.observe(heroSection);
    ctaObserver.observe(earlyAccessSection);
  }
}());
