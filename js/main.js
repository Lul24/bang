/* ============================================================
   Bangtilenydoor Academy — Main JavaScript
   js/main.js
   ============================================================ */

/* ── NAVBAR: scroll effect + hamburger ─────────────────────── */
(function initNavbar() {
  var navbar    = document.getElementById('navbar');
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');

  if (!navbar) return;

  /* Scroll effect */
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger toggle - matches CSS classes */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      var isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on link click */
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Mark active nav link by current page */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(function(link) {
      var href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  }
})();

/* ── SCROLL REVEAL ──────────────────────────────────────────── */
(function initScrollReveal() {
  var elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function(el) {
    observer.observe(el);
  });
})();

/* ── SMOOTH SCROLL for anchor links ────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ── NEWSLETTER button ──────────────────────────────────────── */
(function initNewsletter() {
  document.querySelectorAll('.newsletter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var input = this.previousElementSibling;
      if (input && input.value && input.value.indexOf('@') !== -1) {
        this.textContent = '✓';
        this.style.background = '#2dd4bf';
        input.value = '';
        input.placeholder = "You're subscribed!";
        var self = this;
        setTimeout(function() {
          self.textContent = '→';
          self.style.background = '';
          input.placeholder = 'Your email address';
        }, 3000);
      } else if (input) {
        input.style.borderColor = '#e88282';
        setTimeout(function() {
          input.style.borderColor = '';
        }, 1500);
      }
    });
  });
})();

/* ── APPLICATION ID GENERATOR ──────────────────────────────── */
function generateAppId() {
  var year = new Date().getFullYear();
  var rand = Math.floor(Math.random() * 9000 + 1000);
  return 'BANG-' + year + '-' + rand;
}

/* ── CONTACT FORM (contact.html) ────────────────────────────── */
(function initContactForm() {
  var form    = document.getElementById('contactForm');
  var success = document.getElementById('contactSuccess');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var btn = form.querySelector('.form-submit');
    btn.disabled    = true;
    btn.textContent = 'Sending…';

    /* Simulate async send — swap for real fetch() to Netlify / backend */
    setTimeout(function() {
      form.style.display    = 'none';
      if (success) success.style.display = 'block';
    }, 900);
  });
})();

/* ── MULTI-STEP APPLY FORM (apply.html) ─────────────────────── */
(function initApplyForm() {
  var form = document.getElementById('applyForm');
  if (!form) return;

  var steps     = Array.from(form.querySelectorAll('.form-step'));
  var stepDots  = Array.from(document.querySelectorAll('.step-dot'));
  var stepLines = Array.from(document.querySelectorAll('.step-line'));
  var successEl = document.getElementById('applySuccess');
  var appIdEl   = document.getElementById('generatedAppId');
  var current   = 0;

  function showStep(index) {
    steps.forEach(function(s, i) {
      if (i === index) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });

    stepDots.forEach(function(dot, i) {
      dot.classList.remove('active', 'done');
      if (i === index) {
        dot.classList.add('active');
      }
      if (i < index) {
        dot.classList.add('done');
      }
    });

    stepLines.forEach(function(line, i) {
      if (i < index) {
        line.classList.add('done');
      } else {
        line.classList.remove('done');
      }
    });

    current = index;
  }

  /* Next buttons */
  form.querySelectorAll('.btn-next').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (validateStep(current)) {
        showStep(current + 1);
      }
    });
  });

  /* Prev buttons */
  form.querySelectorAll('.btn-prev').forEach(function(btn) {
    btn.addEventListener('click', function() {
      showStep(current - 1);
    });
  });

  /* Submit */
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateStep(current)) return;

    var submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Submitting…';

    /* Simulate async — replace with real Netlify / API fetch */
    setTimeout(function() {
      var id = generateAppId();
      if (appIdEl) {
        appIdEl.textContent = id;
      }
      if (successEl) {
        form.style.display = 'none';
        successEl.style.display = 'block';
      }

      /* Set WhatsApp deeplink with application info */
      var nameField = document.getElementById('applyName');
      var name = nameField ? nameField.value : 'Applicant';
      var waLink = document.getElementById('waLink');
      if (waLink) {
        var msg = 'Hello, I just submitted my application to Bangtilenydoor Academy. My Application ID is ' + id + '. My name is ' + name + '.';
        waLink.href = 'https://wa.me/256768864425?text=' + encodeURIComponent(msg);
      }
    }, 1000);
  });

  /* Initialise first step */
  showStep(0);

  /* ── Basic validation helper ── */
  function validateStep(index) {
    var step     = steps[index];
    var required = step.querySelectorAll('[required]');
    var valid    = true;

    required.forEach(function(field) {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#e88282';
        valid = false;
      }
      /* Email check */
      if (field.type === 'email' && field.value && field.value.indexOf('@') === -1) {
        field.style.borderColor = '#e88282';
        valid = false;
      }
    });

    /* Terms checkbox on last step */
    var terms = step.querySelector('#termsCheck');
    if (terms && !terms.checked) {
      terms.closest('.form-checkbox').style.outline = '2px solid #e88282';
      valid = false;
    }

    if (!valid) {
      /* Scroll to first error */
      var first = step.querySelector('[style*="e88282"]');
      if (first) {
        first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    return valid;
  }
})();

/* ── FILTER BUTTONS (programs.html) ────────────────────────── */
(function initFilters() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards      = document.querySelectorAll('.program-card[data-level]');

  if (!filterBtns.length) return;

  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      filterBtns.forEach(function(b) {
        b.classList.remove('active');
      });
      this.classList.add('active');

      var filter = this.dataset.filter;

      cards.forEach(function(card) {
        var show = (filter === 'all' || card.dataset.level === filter);
        card.style.display = show ? '' : 'none';
        /* Re-trigger reveal animation */
        if (show) {
          card.classList.remove('revealed');
          setTimeout(function() {
            card.classList.add('revealed');
          }, 50);
        }
      });
    });
  });
})();

/* ── SCHOLARSHIP TYPE SELECTOR (scholarships.html) ─────────── */
(function initScholarshipTypes() {
  document.querySelectorAll('.scholarship-type-card').forEach(function(card) {
    card.addEventListener('click', function() {
      document.querySelectorAll('.scholarship-type-card').forEach(function(c) {
        c.classList.remove('active');
      });
      this.classList.add('active');
    });
  });
})();

/* ── COUNTDOWN TIMER ────────────────────────────────────────── */
(function initCountdown() {
  var timerEl = document.getElementById('countdown');
  if (!timerEl) return;

  /* Target: 30 days from now */
  var deadline = new Date();
  deadline.setDate(deadline.getDate() + 30);
  deadline.setHours(23, 59, 59);

  function update() {
    var diff = deadline - Date.now();
    if (diff <= 0) {
      timerEl.textContent = 'Deadline passed';
      return;
    }

    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    timerEl.innerHTML = 
      '<span>' + pad(d) + '</span>d &nbsp;<span>' + pad(h) + '</span>h &nbsp;<span>' + pad(m) + '</span>m &nbsp;<span>' + pad(s) + '</span>s';
  }

  setInterval(update, 1000);
  update();
})();

/* ── COPY APP ID ────────────────────────────────────────────── */
(function initCopyId() {
  var copyBtn = document.getElementById('copyIdBtn');
  var idEl    = document.getElementById('generatedAppId');
  if (!copyBtn || !idEl) return;

  copyBtn.addEventListener('click', function() {
    navigator.clipboard.writeText(idEl.textContent).then(function() {
      copyBtn.textContent = '✓ Copied!';
      setTimeout(function() {
        copyBtn.textContent = 'Copy ID';
      }, 2000);
    }).catch(function() {
      /* Fallback for older browsers */
      var range = document.createRange();
      range.selectNode(idEl);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      document.execCommand('copy');
      copyBtn.textContent = '✓ Copied!';
      setTimeout(function() {
        copyBtn.textContent = 'Copy ID';
      }, 2000);
    });
  });
})();