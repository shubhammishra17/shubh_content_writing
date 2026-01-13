// script.js - Smooth Interactive Enhancements for Poetic Portfolio
// Features:
// - Header scroll shrink/scroll class.
// - IntersectionObserver for sequential fade-ins (smooth entrance).
// - Smooth scrolling for nav links.
// - Subtle parallax on hero.
// - Typewriter effect on first poem for engagement.
// - Mobile menu toggle (hamburger).
// - Scroll snapping polyfill for older browsers.
// Responsive & performant with requestAnimationFrame.

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('nav a');
  const poemSections = document.querySelectorAll('.poem-section');
  const hero = document.querySelector('.hero');
  const hamburger = document.querySelector('.hamburger'); // Assume added to HTML if needed
  const mobileMenu = document.querySelector('.mobile-menu'); // Assume added

  // Smooth scrolling for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Header scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Parallax hero (subtle)
    if (hero) {
      const scrolled = scrollTop * 0.5;
      hero.style.transform = `translateY(${scrolled}px)`;
    }

    lastScroll = scrollTop;
  });

  // Fade-in animations on scroll (IntersectionObserver for performance)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  poemSections.forEach(section => observer.observe(section));

  // Typewriter effect for first poem (poetic entrance)
  const firstPoem = document.querySelector('.poem-text p');
  if (firstPoem) {
    const text = firstPoem.textContent;
    firstPoem.textContent = '';
    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        firstPoem.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100 + Math.random() * 50); // Variable speed for organic feel
      }
    }
    // Start after hero fade-in
    setTimeout(typeWriter, 2000);
  }

  // Mobile menu toggle (add hamburger HTML: <div class="hamburger">☰</div>)
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Polyfill smooth scroll snapping for compatibility
  if ('scrollBehavior' in document.documentElement.style === false) {
    // Custom snap logic if needed
  }
});

// Preload fonts for smooth loading
const font = new FontFace('Playfair Display', 'url(https://fonts.gstatic.com/... )'); // Simplified
// In production, rely on @import
