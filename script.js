/* ============================================
   MARBEN DANIEL SIREGAR - PORTFOLIO WEBSITE
   JavaScript - All Interactive Features
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // 1. LOADING SCREEN
  // ============================================
  const loadingScreen = document.querySelector('.loading-screen');
  
  const hideLoader = () => {
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
      document.body.classList.remove('loading');
    }
  };

  // Hide loader after content loads or after 2s max
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 1500);
  });
  setTimeout(hideLoader, 3000); // Fallback

  // ============================================
  // 2. NAVIGATION
  // ============================================
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect on navbar
  const handleNavScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Hamburger toggle
  const toggleMobileMenu = () => {
    if (hamburger) hamburger.classList.toggle('active');
    if (navMenu) navMenu.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu?.classList.contains('active') ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    if (hamburger) hamburger.classList.remove('active');
    if (navMenu) navMenu.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (hamburger) hamburger.addEventListener('click', toggleMobileMenu);
  if (navOverlay) navOverlay.addEventListener('click', closeMobileMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNav = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = navbar ? navbar.offsetHeight : 70;
          const targetPosition = target.offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ============================================
  // 3. TYPING ANIMATION
  // ============================================
  const typingElement = document.getElementById('typing-text');
  const typingTexts = [
    'Web Developer',
    'Database Enthusiast',
    'UI/UX Designer',
    'Roblox Developer',
    'IS Student'
  ];
  
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  const typeEffect = () => {
    if (!typingElement) return;
    
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
      typingDelay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % typingTexts.length;
      typingDelay = 500;
    }

    setTimeout(typeEffect, typingDelay);
  };

  if (typingElement) {
    setTimeout(typeEffect, 1000);
  }

  // ============================================
  // 4. SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================
  // 5. ANIMATED STATISTICS COUNTER
  // ============================================
  const counters = document.querySelectorAll('[data-target]');
  let countersAnimated = new Set();

  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);
      
      counter.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    requestAnimationFrame(updateCounter);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated.has(entry.target)) {
        countersAnimated.add(entry.target);
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ============================================
  // 6. SKILL PROGRESS BARS
  // ============================================
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progress = entry.target.getAttribute('data-progress');
        entry.target.style.width = progress + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ============================================
  // 7. SKILL CATEGORY TABS
  // ============================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillGroups = document.querySelectorAll('.skill-group');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      
      // Update active tab
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Show/hide skill groups
      skillGroups.forEach(group => {
        if (category === 'all' || group.getAttribute('data-category') === category) {
          group.classList.add('active');
          // Re-trigger skill bar animations
          group.querySelectorAll('.skill-progress').forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.width = progress + '%';
            }, 100);
          });
        } else {
          group.classList.remove('active');
        }
      });
    });
  });

  // ============================================
  // 8. PROJECT FILTERS
  // ============================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      // Update active filter
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter projects
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'scaleIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
          card.style.animation = '';
        }
      });
    });
  });

  // ============================================
  // 9. CONTACT FORM
  // ============================================
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      const subject = contactForm.querySelector('[name="subject"]');
      const message = contactForm.querySelector('[name="message"]');

      // Validation
      if (!name?.value.trim() || !email?.value.trim() || !message?.value.trim()) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
      }

      // Success (no real backend)
      showFormMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon! 🚀', 'success');
      contactForm.reset();
    });
  }

  const showFormMessage = (text, type) => {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    
    setTimeout(() => {
      formMessage.className = 'form-message';
      formMessage.style.display = 'none';
    }, 5000);
  };

  // ============================================
  // 10. BACK TO TOP BUTTON
  // ============================================
  const backToTop = document.getElementById('back-to-top');

  const handleBackToTop = () => {
    if (!backToTop) return;
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  };

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // 11. PARALLAX HERO EFFECT
  // ============================================
  const heroShapes = document.querySelectorAll('.hero-shape');
  
  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    heroShapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.02;
      const x = (clientX - centerX) * speed;
      const y = (clientY - centerY) * speed;
      shape.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

  // ============================================
  // 12. DYNAMIC YEAR IN FOOTER
  // ============================================
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ============================================
  // 13. SCROLL EVENT HANDLER (Debounced)
  // ============================================
  let scrollTimeout;
  const handleScroll = () => {
    if (scrollTimeout) cancelAnimationFrame(scrollTimeout);
    scrollTimeout = requestAnimationFrame(() => {
      handleNavScroll();
      highlightNav();
      handleBackToTop();
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Initial call
  handleNavScroll();
  highlightNav();
  handleBackToTop();

  // ============================================
  // 14. PARTICLES BACKGROUND (Simple)
  // ============================================
  const particlesContainer = document.getElementById('particles');
  
  if (particlesContainer) {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: rgba(59, 130, 246, ${Math.random() * 0.3 + 0.1});
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 10 + 8}s ease-in-out infinite ${Math.random() * 5}s;
        pointer-events: none;
      `;
      particlesContainer.appendChild(particle);
    }
  }

});
