/* ============================================
   LANDING PAGE — Premium JavaScript
   Loader, particles, multi-layer parallax,
   scroll reveals, countup, Framer Motion
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbarScroll();
  initParticles();
  initFireSmokeCanvas();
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
   FIRE & SMOKE CANVAS SIMULATION
   ============================================ */
function initFireSmokeCanvas() {
  const canvas = document.getElementById('fire-smoke-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
  let height = (canvas.height = canvas.parentElement.offsetHeight || window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
  }, { passive: true });

  // Smoke particle class
  class SmokeParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      // Spawn near the left-center area where fire smoke naturally rises
      this.x = width * (0.05 + Math.random() * 0.45);
      this.y = initial ? height * (0.2 + Math.random() * 0.7) : height * (0.6 + Math.random() * 0.3);
      this.vx = 0.3 + Math.random() * 0.9;
      this.vy = -(0.5 + Math.random() * 1.2);
      this.radius = 20 + Math.random() * 40;
      this.maxRadius = 90 + Math.random() * 80;
      this.alpha = 0.01;
      this.maxAlpha = 0.12 + Math.random() * 0.14;
      this.growth = 0.25 + Math.random() * 0.35;
      this.rotation = Math.random() * Math.PI * 2;
      this.vr = (Math.random() - 0.5) * 0.01;
      this.life = 0;
      this.maxLife = 180 + Math.random() * 240;
    }

    update() {
      this.life++;
      this.x += this.vx + Math.sin(this.life * 0.02) * 0.4;
      this.y += this.vy;
      this.rotation += this.vr;

      if (this.radius < this.maxRadius) {
        this.radius += this.growth;
      }

      // Fade in and fade out
      const progress = this.life / this.maxLife;
      if (progress < 0.2) {
        this.alpha = (progress / 0.2) * this.maxAlpha;
      } else if (progress > 0.6) {
        this.alpha = (1 - (progress - 0.6) / 0.4) * this.maxAlpha;
      } else {
        this.alpha = this.maxAlpha;
      }

      if (this.life >= this.maxLife || this.y < -50 || this.x > width + 50) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);

      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, this.radius);
      grad.addColorStop(0, `rgba(215, 205, 195, ${this.alpha})`);
      grad.addColorStop(0.4, `rgba(160, 140, 125, ${this.alpha * 0.6})`);
      grad.addColorStop(0.7, `rgba(100, 80, 65, ${this.alpha * 0.25})`);
      grad.addColorStop(1, 'rgba(40, 30, 20, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Ember spark particle class
  class EmberSpark {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = width * (0.05 + Math.random() * 0.5);
      this.y = initial ? height * Math.random() : height * (0.7 + Math.random() * 0.3);
      this.vx = -1 + Math.random() * 2.5;
      this.vy = -(1.2 + Math.random() * 3.5);
      this.size = 1.2 + Math.random() * 3.2;
      this.alpha = 0.4 + Math.random() * 0.6;
      this.life = 0;
      this.maxLife = 60 + Math.random() * 120;
      this.hue = 15 + Math.random() * 35; // 15=deep orange/red, 50=bright yellow
    }

    update() {
      this.life++;
      this.x += this.vx + Math.sin(this.life * 0.1) * 0.6;
      this.y += this.vy;
      this.alpha *= 0.985;

      if (this.life >= this.maxLife || this.alpha <= 0.05 || this.y < -20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.shadowBlur = this.size * 3;
      ctx.shadowColor = `hsl(${this.hue}, 100%, 60%)`;
      ctx.fillStyle = `hsla(${this.hue}, 100%, 75%, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Create particles
  const smokeCount = 35;
  const emberCount = 65;
  const smokeParticles = Array.from({ length: smokeCount }, () => new SmokeParticle());
  const emberSparks = Array.from({ length: emberCount }, () => new EmberSpark());

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw smoke
    smokeParticles.forEach((sp) => {
      sp.update();
      sp.draw();
    });

    // Update and draw embers
    emberSparks.forEach((ep) => {
      ep.update();
      ep.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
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
