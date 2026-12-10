/**
 * RankHive Main Scripts
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Sticky Header scroll effect
  const header = document.getElementById('site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('bg-black/95', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'shadow-xl');
        header.classList.remove('bg-transparent');
      } else {
        header.classList.remove('bg-black/95', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'shadow-xl');
        header.classList.add('bg-transparent');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
  }

  // 3. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      const isExpanded = mobileMenu.classList.contains('hidden');
      if (isExpanded) {
        mobileMenu.classList.remove('hidden');
        if (menuIcon) menuIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    });
  }

  // 4. Mobile Services Dropdown
  const mobileServicesBtn = document.getElementById('mobile-services-btn');
  const mobileServicesSubmenu = document.getElementById('mobile-services-submenu');
  const mobileServicesChevron = document.getElementById('mobile-services-chevron');

  if (mobileServicesBtn && mobileServicesSubmenu) {
    mobileServicesBtn.addEventListener('click', function () {
      mobileServicesSubmenu.classList.toggle('hidden');
      if (mobileServicesChevron) {
        mobileServicesChevron.classList.toggle('rotate-180');
      }
    });
  }

  // 5. Hero Particle Canvas Animation
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const resizeCanvas = () => {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      };
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      const particles = [];
      const particleCount = 60;

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(244, 180, 0, ${p.opacity})`;
          ctx.fill();
        });
        requestAnimationFrame(animate);
      }
      animate();
    }
  }

  // 6. FAQ Accordion Functionality
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', function () {
        const isOpen = !answer.classList.contains('hidden');

        // Close all other FAQs
        faqItems.forEach((other) => {
          const otherAnswer = other.querySelector('.faq-answer');
          const otherIcon = other.querySelector('.faq-icon');
          const otherBtn = other.querySelector('.faq-question span');
          if (otherAnswer && other !== item) {
            otherAnswer.classList.add('hidden');
            other.classList.remove('border-gold/40', 'shadow-lg');
            other.classList.add('border-white/10');
            if (otherIcon) otherIcon.classList.remove('rotate-180');
            if (otherBtn) otherBtn.classList.remove('text-gold');
          }
        });

        if (isOpen) {
          answer.classList.add('hidden');
          item.classList.remove('border-gold/40', 'shadow-lg');
          item.classList.add('border-white/10');
          if (icon) icon.classList.remove('rotate-180');
          const span = questionBtn.querySelector('span');
          if (span) span.classList.remove('text-gold');
        } else {
          answer.classList.remove('hidden');
          item.classList.add('border-gold/40', 'shadow-lg');
          item.classList.remove('border-white/10');
          if (icon) icon.classList.add('rotate-180');
          const span = questionBtn.querySelector('span');
          if (span) span.classList.add('text-gold');
        }
      });
    }
  });

  // 7. Contact Form Handling
  const contactForm = document.getElementById('rankhive-contact-form');
  const formSuccess = document.getElementById('contact-form-success');
  const formError = document.getElementById('contact-form-error');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Submitting...';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }

      const formData = new FormData(contactForm);

      try {
        const response = await fetch('https://formspree.io/f/xykrnpnb', {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        if (response.ok) {
          contactForm.classList.add('hidden');
          if (formSuccess) formSuccess.classList.remove('hidden');
        } else {
          if (formError) {
            formError.classList.remove('hidden');
            formError.textContent = 'Something went wrong. Please try again or reach out to us directly.';
          }
        }
      } catch (err) {
        if (formError) {
          formError.classList.remove('hidden');
          formError.textContent = 'Network error. Please check your connection and try again.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Get Free SEO Audit <i data-lucide="send" class="w-4 h-4 ml-2"></i>';
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      }
    });
  }
});
