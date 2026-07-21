/* ============================================
   LANDING PAGE — Premium JavaScript
   Loader, particles, multi-layer parallax,
   scroll reveals, countup, Framer Motion
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbarScroll();
  initParticles();
  initMultiLayerParallax();
  initScrollReveal();
  initCountUp();
  initSmoothScroll();
  initFramerMotion();
  initGatewayReveal();
});

/* ============================================
   LOADING SCREEN
   ============================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const hide = () => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hide, 600);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 600));
    setTimeout(hide, 2500); // failsafe
  }
}

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ============================================
   PARTICLES: Embers + Ash + Green
   ============================================ */
function initParticles() {
  const container = document.querySelector('.hero__particles');
  if (!container) return;

  for (let i = 0; i < 55; i++) createParticle(container, 'ember');   // main fire stream
  for (let i = 0; i < 25; i++) createParticle(container, 'lava');    // heavy lava blobs
  for (let i = 0; i < 30; i++) createParticle(container, 'ash');     // floating ash
  for (let i = 0; i < 30; i++) createParticle(container, 'spark');   // high-speed sparks
  for (let i = 0; i < 14; i++) createParticle(container, 'green');   // post-fire regrowth
}

function createParticle(container, type) {
  const p = document.createElement('div');
  p.classList.add('particle', `particle--${type}`);

  const left   = 5  + Math.random() * 90;
  const bottom = 35 + Math.random() * 45;
  const dx     = -60 + Math.random() * 120;

  if (type === 'ember') {
    const size  = 2.5 + Math.random() * 4;
    const dur   = 3   + Math.random() * 7;
    const delay = Math.random() * 14;
    const hue   = 10  + Math.random() * 30;
    Object.assign(p.style, {
      left: `${left}%`, bottom: `${bottom}%`,
      width: `${size}px`, height: `${size}px`,
      animationDuration: `${dur}s`, animationDelay: `${delay}s`,
      background: `radial-gradient(circle, hsla(${hue},95%,60%,1), hsla(${hue},90%,35%,0.2))`,
      boxShadow: `0 0 ${size * 3}px hsla(${hue},90%,55%,0.8)`,
    });

  } else if (type === 'lava') {
    const size  = 5  + Math.random() * 10;
    const dur   = 2  + Math.random() * 4;
    const delay = Math.random() * 10;
    const hue   = 15 + Math.random() * 20;  // deep orange-red
    Object.assign(p.style, {
      left: `${20 + Math.random() * 60}%`,
      bottom: `${Math.random() * 20}%`,
      width: `${size}px`, height: `${size}px`,
      animationDuration: `${dur}s`, animationDelay: `${delay}s`,
      background: `radial-gradient(circle, hsla(${hue},100%,65%,1), hsla(${hue},80%,30%,0.5))`,
      boxShadow: `0 0 ${size * 2}px hsla(${hue},100%,50%,0.9), 0 0 ${size * 5}px hsla(${hue},90%,40%,0.4)`,
      borderRadius: '40% 60% 55% 45%',
    });

  } else if (type === 'ash') {
    const size  = 1   + Math.random() * 2.5;
    const dur   = 8   + Math.random() * 14;
    const delay = Math.random() * 15;
    Object.assign(p.style, {
      left: `${left}%`, bottom: `${bottom}%`,
      width: `${size}px`, height: `${size}px`,
      animationDuration: `${dur}s`, animationDelay: `${delay}s`,
      background: `rgba(180,180,185,0.55)`,
      borderRadius: '2px',
    });

  } else if (type === 'spark') {
    const size  = 1.5 + Math.random() * 3;
    const dur   = 1.5 + Math.random() * 3;
    const delay = Math.random() * 12;
    const hue   = 30  + Math.random() * 20;  // yellow-gold
    const rot   = Math.random() * 360;
    Object.assign(p.style, {
      left: `${20 + Math.random() * 60}%`,
      bottom: `${5  + Math.random() * 30}%`,
      width: `${size * 3}px`, height: `${size * 0.5}px`,  // elongated spark
      borderRadius: '50%',
      animationDuration: `${dur}s`, animationDelay: `${delay}s`,
      background: `linear-gradient(90deg, transparent, hsla(${hue},100%,80%,1), transparent)`,
      boxShadow: `0 0 ${size * 2}px hsla(${hue},100%,65%,0.9)`,
    });
    p.style.setProperty('--rot', `${rot}deg`);

  } else /* green */ {
    const size  = 2   + Math.random() * 3;
    const dur   = 8   + Math.random() * 12;
    const delay = 3   + Math.random() * 14;
    Object.assign(p.style, {
      left: `${left}%`, bottom: `${bottom}%`,
      width: `${size}px`, height: `${size}px`,
      animationDuration: `${dur}s`, animationDelay: `${delay}s`,
      background: `radial-gradient(circle, rgba(74,222,128,0.9), rgba(74,222,128,0.1))`,
      boxShadow: `0 0 ${size * 2}px rgba(74,222,128,0.6)`,
    });
  }

  p.style.setProperty('--dx', `${dx}px`);
  container.appendChild(p);
}

/* ============================================
   MULTI-LAYER PARALLAX
   ============================================ */
function initMultiLayerParallax() {
  const layers = document.querySelectorAll('[data-parallax]');
  const bgImg = document.querySelector('.hero__bg img');
  if (!layers.length && !bgImg) return;

  const hero = document.querySelector('.hero');

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const heroH = hero ? hero.offsetHeight : window.innerHeight;

        if (scrollY < heroH * 1.5) {
          layers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-parallax')) || 0.2;
            const y = scrollY * speed;
            layer.style.transform = `translateY(${y}px)`;
          });

          if (bgImg) {
            const imgY = scrollY * 0.35;
            bgImg.style.transform = `translateY(${imgY}px) scale(1.08)`;
          }
        }

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ============================================
   SCROLL REVEAL (fade-up + blur)
   ============================================ */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-up');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ============================================
   COUNT-UP ANIMATION
   ============================================ */
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

function animateCount(el) {
  const target = el.getAttribute('data-count');
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  const finalText = el.getAttribute('data-final') || null;
  const isDecimal = target.includes('.');
  const absTarget = parseFloat(target.replace(/[^0-9.]/g, ''));
  const decimalPlaces = isDecimal ? (target.split('.')[1] || '').length : 0;
  const duration = 2200;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Cubic ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = absTarget * eased;

    let formatted = decimalPlaces > 0
      ? current.toFixed(decimalPlaces)
      : Math.floor(current).toLocaleString('id-ID');

    el.textContent = prefix + formatted + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else if (finalText) {
      el.textContent = finalText;
    }
  }

  requestAnimationFrame(update);
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ============================================
   FRAMER MOTION ENHANCED ANIMATIONS
   Uses Framer Motion for premium micro-interactions
   ============================================ */
function initFramerMotion() {
  // Check if Framer Motion is available
  if (typeof window.Motion === 'undefined' && typeof window.FramerMotion === 'undefined') {
    // Framer Motion not loaded, use CSS-only fallback animations
    initCSSFallbackAnimations();
    return;
  }

  const motion = window.Motion || window.FramerMotion;
  if (!motion || !motion.animate) {
    initCSSFallbackAnimations();
    return;
  }

  const { animate, stagger } = motion;

  // Animate hero badge
  const heroBadge = document.querySelector('.hero__badge');
  if (heroBadge) {
    animate(heroBadge, {
      opacity: [0, 1],
      y: [20, 0],
    }, {
      duration: 0.8,
      delay: 0.3,
      easing: [0.16, 1, 0.3, 1]
    });
  }

  // Animate hero title with spring entrance
  const heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    animate(heroTitle, {
      opacity: [0, 1],
      y: [40, 0],
      filter: ['blur(10px)', 'blur(0px)']
    }, {
      duration: 1.2,
      delay: 0.5,
      easing: [0.16, 1, 0.3, 1]
    });
  }

  // Animate hero description
  const heroDesc = document.querySelector('.hero__desc');
  if (heroDesc) {
    animate(heroDesc, {
      opacity: [0, 1],
      y: [30, 0],
    }, {
      duration: 1,
      delay: 0.8,
      easing: [0.16, 1, 0.3, 1]
    });
  }

  // Animate hero buttons
  const heroButtons = document.querySelector('.hero__buttons');
  if (heroButtons) {
    animate(heroButtons, {
      opacity: [0, 1],
      y: [20, 0],
      scale: [0.95, 1]
    }, {
      duration: 0.8,
      delay: 1.0,
      easing: [0.16, 1, 0.3, 1]
    });
  }

  // Animate glass card
  const glassCard = document.querySelector('.glass-card');
  if (glassCard) {
    animate(glassCard, {
      opacity: [0, 1],
      x: [40, 0],
      scale: [0.95, 1]
    }, {
      duration: 1,
      delay: 1.2,
      easing: [0.16, 1, 0.3, 1]
    });
  }

  // Add hover pulse to stat cards
  document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      if (animate) {
        animate(card, { scale: [1, 1.04, 1.02] }, { duration: 0.3 });
      }
    });
  });

  // Add hover micro-animation to feature cards
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.feature-card__icon');
      if (icon && animate) {
        animate(icon, { rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] }, { duration: 0.5 });
      }
    });
  });
}

/* ============================================
   CSS FALLBACK ANIMATIONS
   If Framer Motion fails to load
   ============================================ */
function initCSSFallbackAnimations() {
  // Feature card icon hover via CSS
  const style = document.createElement('style');
  style.textContent = `
    .feature-card:hover .feature-card__icon {
      animation: iconBounce 0.5s ease;
    }
    @keyframes iconBounce {
      0% { transform: scale(1) rotate(0deg); }
      30% { transform: scale(1.1) rotate(-5deg); }
      60% { transform: scale(1.05) rotate(5deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    .stat-card:hover {
      animation: cardPop 0.3s ease;
    }
    @keyframes cardPop {
      0% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-6px) scale(1.04); }
      100% { transform: translateY(-6px) scale(1.02); }
    }
  `;
  document.head.appendChild(style);
}

/* ============================================
   GATEWAY SECTION REVEAL
   fade + scale-up animation as section enters viewport
   ============================================ */
function initGatewayReveal() {
  const els = document.querySelectorAll('.gateway-reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}
