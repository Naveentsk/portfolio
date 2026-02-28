/* ============================================================
   NAVEEN TSK — PORTFOLIO — script.js
   GSAP + ScrollTrigger Animations
   ============================================================ */

/* === GSAP PLUGIN REGISTRATION === */
gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const tl = gsap.timeline();

  tl.to('.loader-fill', {
    width: '100%',
    duration: 1.8,
    ease: 'power2.inOut'
  })
  .to('.loader-text', {
    innerHTML: 'Ready.',
    duration: 0.3,
    ease: 'none'
  }, '-=0.3')
  .to('#loader', {
    opacity: 0,
    y: -30,
    duration: 0.6,
    ease: 'power2.in',
    onComplete: () => {
      loader.style.display = 'none';
      initAnimations(); // kick off main animations after loader
    }
  }, '+=0.2');
});

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  if (!cursor || !follower) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX, followerY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.14;
    followerY += (mouseY - followerY) * 0.14;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effects on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .project-card, .skill-category, .cert-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.background = 'var(--neon-purple)';
      follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.borderColor = 'rgba(168, 85, 247, 0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = 'var(--neon-blue)';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'rgba(0, 212, 255, 0.5)';
    });
  });
})();

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('scroll-progress').style.width = progress + '%';
});

/* ============================================================
   NAVBAR SCROLL STATE
   ============================================================ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ============================================================
   HAMBURGER / MOBILE MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('active')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ============================================================
   TYPING ANIMATION — HERO ROLE
   ============================================================ */
(function typeRole() {
  const roles = [
    'Full Stack Developer',
    'Frontend Engineer',
    'Backend Learner',
    'Problem Solver',
    'CS Student'
  ];
  let rIndex = 0, cIndex = 0, deleting = false;
  const el = document.getElementById('typed-role');

  function type() {
    if (!el) return;
    const current = roles[rIndex];

    if (!deleting) {
      el.textContent = current.substring(0, cIndex + 1);
      cIndex++;
      if (cIndex === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.substring(0, cIndex - 1);
      cIndex--;
      if (cIndex === 0) {
        deleting = false;
        rIndex = (rIndex + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 60 : 95);
  }
  setTimeout(type, 2200); // delay for loader
})();

/* ============================================================
   MAIN ANIMATIONS — CALLED AFTER LOADER
   ============================================================ */
function initAnimations() {

  /* --- HERO ENTRANCE --- */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-grid', { opacity: 0, duration: 1.2 }, 0)
    .from('.orb', { opacity: 0, scale: 0.5, duration: 1.5, stagger: 0.15 }, 0)
    .to('.hero-badge', { opacity: 1, y: 0, duration: 0.7 }, 0.3)
    .from('.name-line:nth-child(1)', { opacity: 0, y: 80, duration: 0.9 }, 0.6)
    .from('.name-line:nth-child(2)', { opacity: 0, y: 80, duration: 0.9 }, 0.8)
    .from('.hero-role', { opacity: 0, x: -20, duration: 0.6 }, 1.1)
    .from('.hero-tagline', { opacity: 0, y: 20, duration: 0.6 }, 1.3)
    .from('.hero-actions', { opacity: 0, y: 20, duration: 0.6 }, 1.5)
    .from('.hero-meta', { opacity: 0, y: 20, duration: 0.6 }, 1.7)
    .from('.hero-scroll-hint', { opacity: 0, y: 10, duration: 0.5 }, 2.0);

  /* --- SCROLL REVEAL (generic [data-reveal]) --- */
  gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
    // Skip hero elements (already animated)
    if (el.closest('#hero')) return;

    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  /* --- SKILL BARS --- */
  gsap.utils.toArray('.skill-fill').forEach(bar => {
    const targetWidth = bar.getAttribute('data-width') + '%';
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(bar, {
          width: targetWidth,
          duration: 1.4,
          ease: 'power2.out',
          delay: 0.1
        });
      }
    });
  });

  /* --- SKILL CATEGORIES STAGGER --- */
  gsap.utils.toArray('.skill-category').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  /* --- PROJECT CARDS STAGGER --- */
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.7,
        delay: i * 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  /* --- CERT CARDS --- */
  gsap.utils.toArray('.cert-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
      {
        opacity: 1, x: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  /* --- LANG CHIPS STAGGER --- */
  gsap.utils.toArray('.lang-chips').forEach(container => {
    const chips = container.querySelectorAll('.lang-chip');
    gsap.fromTo(chips,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1, scale: 1,
        duration: 0.4,
        stagger: 0.07,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: container,
          start: 'top 88%'
        }
      }
    );
  });

  /* --- ABOUT VISUAL ROTATE ORBS (on scroll) --- */
  gsap.to('.avatar-glow', {
    scale: 1.3,
    opacity: 0.3,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  /* --- SECTION LABELS SLIDE IN --- */
  gsap.utils.toArray('.section-label').forEach(label => {
    gsap.fromTo(label,
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0,
        duration: 0.5,
        scrollTrigger: {
          trigger: label,
          start: 'top 90%'
        }
      }
    );
  });

  /* --- CONTACT ITEMS STAGGER --- */
  gsap.utils.toArray('.contact-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%'
        }
      }
    );
  });

  /* --- FOOTER --- */
  gsap.fromTo('footer',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: 0.7,
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 95%'
      }
    }
  );
}

/* ============================================================
   ACTIVE NAV LINK HIGHLIGHT
   ============================================================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--neon-blue)';
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));
})();

/* ============================================================
   CONTACT FORM SUBMIT HANDLER
   ============================================================ */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const success = document.getElementById('form-success');

  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  setTimeout(() => {
    success.classList.remove('hidden');
    e.target.reset();
    btn.textContent = 'Send Message ✓';
    btn.disabled = false;
    btn.style.opacity = '1';

    gsap.from(success, {
      opacity: 0, y: 10, duration: 0.5, ease: 'power2.out'
    });

    setTimeout(() => {
      success.classList.add('hidden');
      btn.innerHTML = 'Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
    }, 5000);
  }, 1200);
}

/* ============================================================
   PROJECT CARD — MOUSE GLOW FOLLOW EFFECT
   ============================================================ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.project-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0,212,255,0.08) 0%, transparent 60%)`;
    }
  });
});

/* ============================================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navHeight = document.getElementById('navbar').offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   PARALLAX ON HERO ORBS (subtle mouse movement)
   ============================================================ */
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  gsap.to('.orb-1', { x: dx * 20, y: dy * 20, duration: 1.5, ease: 'power1.out' });
  gsap.to('.orb-2', { x: dx * -15, y: dy * -15, duration: 1.5, ease: 'power1.out' });
  gsap.to('.orb-3', { x: dx * 10, y: dy * 10, duration: 1.5, ease: 'power1.out' });
});

/* ============================================================
   CONSOLE GREETING
   ============================================================ */
console.log('%c👋 Hey there, developer!', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cNaveen TSK | Full Stack Developer', 'color: #a855f7; font-size: 12px;');
console.log('%cLooking at the source? Impressive! Feel free to reach out.', 'color: #7a9cc4; font-size: 11px;');
