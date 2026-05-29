    // ── Nav scroll behaviour ──────────────────
    const nav = document.getElementById('main-nav');
    const heroSection = document.getElementById('hero');

    // IntersectionObserver : dès que le hero n'est plus visible → scrolled
    const navObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      },
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
    );
    navObserver.observe(heroSection);


    // ── Mobile nav toggle ─────────────────────
    const navToggle = document.getElementById('nav-toggle');
    const navLinks  = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });


    // ── Hero parallax ─────────────────────────
    const heroBg = document.getElementById('hero-img');

    function updateParallax() {
      const scrollY = window.scrollY;
      const heroHeight = document.getElementById('hero').offsetHeight;
      if (scrollY < heroHeight) {
        const factor = scrollY * 0.35;
        heroBg.style.transform = `scale(1.0) translateY(${factor}px)`;
      }
    }

    window.addEventListener('scroll', updateParallax, { passive: true });


    

    // ── Modales fournisseurs ─────────────────────
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    function openModal(id) {
      const overlay = document.getElementById('modal-' + id);
      if (!overlay) return;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      // Déclenche l'animation au prochain frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => overlay.classList.add('visible'));
      });
      // Focus sur le bouton fermer pour l'accessibilité
      overlay.querySelector('.modal-close-x').focus();
    }

    function closeModal(overlay) {
      overlay.classList.remove('visible');
      overlay.addEventListener('transitionend', function handler() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        overlay.removeEventListener('transitionend', handler);
      });
    }

    // Clic sur les badges
    document.querySelectorAll('.eng-card[data-modal]').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.modal));
      // Accessibilité clavier
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.modal);
        }
      });
    });

    // Boutons fermeture dans chaque modale
    document.querySelectorAll('.modal-close-btn, .modal-close-x').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.closest('.modal-overlay')));
    });

    // Clic sur l'overlay (hors de la boîte)
    modalOverlays.forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // Touche Echap
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const openOverlay = document.querySelector('.modal-overlay.open');
        if (openOverlay) closeModal(openOverlay);
      }
    });


    // ── Smooth scroll polyfill for older Safari ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ── Chargement robuste des images via fetch+blob ──────────────────
    // Garantit l'affichage même quand le serveur de prod sert mal les fichiers statiques
    const IMG_CACHE_VER = 'v5';

    function loadImageRobust(imgEl) {
      // Les images dans <picture> sont déjà servies en WebP — ne pas écraser le choix du navigateur
      if (imgEl.closest('picture')) return;
      const src = imgEl.getAttribute('src') || imgEl.getAttribute('data-src');
      if (!src || src.startsWith('data:') || src.startsWith('blob:')) return;

      const cacheKey = 'imgblob_' + IMG_CACHE_VER + '_' + src.split('?')[0];

      // 1. Essayer le cache localStorage d'abord
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) { imgEl.src = cached; return; }
      } catch(e) {}

      // 2. Charger via fetch (même domaine, pas de CORS)
      fetch(src)
        .then(function(r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.blob();
        })
        .then(function(blob) {
          // Compresser en JPEG via canvas pour réduire la taille
          const blobUrl = URL.createObjectURL(blob);
          const tempImg = new Image();
          tempImg.onload = function() {
            URL.revokeObjectURL(blobUrl);
            try {
              const canvas = document.createElement('canvas');
              const maxPx = imgEl.classList.contains('ecrin-img') ? 900 :
                            imgEl.closest('.medallion-wrap') ? 480 :
                            imgEl.id === 'hero-img' ? 1400 : 400;
              let w = tempImg.naturalWidth, h = tempImg.naturalHeight;
              if (w > maxPx || h > maxPx) {
                if (w >= h) { h = Math.round(h * maxPx / w); w = maxPx; }
                else        { w = Math.round(w * maxPx / h); h = maxPx; }
              }
              canvas.width = w; canvas.height = h;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, w, h);
              ctx.drawImage(tempImg, 0, 0, w, h);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
              imgEl.src = dataUrl;
              try { localStorage.setItem(cacheKey, dataUrl); } catch(e) {}
            } catch(e) {
              imgEl.src = blobUrl; // Fallback : blob direct
            }
          };
          tempImg.onerror = function() { URL.revokeObjectURL(blobUrl); };
          tempImg.src = blobUrl;
        })
        .catch(function() {
          // Silently fail — l'img src original reste intact
        });
    }

    // Appliquer à toutes les images du site
    window.addEventListener('DOMContentLoaded', function() {
      document.querySelectorAll('img').forEach(function(img) {
        loadImageRobust(img);
      });
    });
// ── GSAP ScrollTrigger ────────────────────
  gsap.registerPlugin(ScrollTrigger);

  // Section Histoire — médaillon + texte
  gsap.to('.histoire-logo-col', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#histoire',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  });

  gsap.to('.histoire-text-col', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power2.out',
    delay: 0.2,
    scrollTrigger: {
      trigger: '#histoire',
      start: 'top 70%',
      toggleActions: 'play none none reverse'
    }
  });

  // Section Saveurs — cartes en cascade
  gsap.utils.toArray('.saveur-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power2.out',
      delay: i * 0.1,
      scrollTrigger: {
        trigger: '.saveurs-grid',
        start: 'top 78%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Section Engagements — cartes en cascade
  gsap.utils.toArray('.eng-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: 'power2.out',
      delay: i * 0.08,
      scrollTrigger: {
        trigger: '.engagements-grid',
        start: 'top 78%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Section Écrins — entrée horizontale opposée
  gsap.to('.ecrin-card:first-child', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.ecrins-grid',
      start: 'top 78%',
      toggleActions: 'play none none reverse'
    }
  });

  gsap.to('.ecrin-card:last-child', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power2.out',
    delay: 0.15,
    scrollTrigger: {
      trigger: '.ecrins-grid',
      start: 'top 78%',
      toggleActions: 'play none none reverse'
    }
  });

  // Section Trouver — cartes
  gsap.utils.toArray('.trouver-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: i * 0.15,
      scrollTrigger: {
        trigger: '.trouver-grid',
        start: 'top 78%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Citation engagements
  gsap.to('.eng-mention', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.eng-mention',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  });

  // CTA écrins
  gsap.to('.ecrins-cta-wrap', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.ecrins-cta-wrap',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  });
