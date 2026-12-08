// ===== Header scroll effect =====
const header = document.getElementById('header');

function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('open');
});

// Close menu on link click
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('open');
  });
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== Intersection Observer for animations =====
const animateElements = document.querySelectorAll('[data-animate]');

const observerOptions = {
  root: null,
  rootMargin: '0px 0px -80px 0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('is-visible');
      }, parseInt(delay));
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

animateElements.forEach(el => observer.observe(el));

// ===== Counter animation =====
const statNumbers = document.querySelectorAll('.stat__number');

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));


// ===== Active nav link highlight =====
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      nav.querySelectorAll('.nav__link').forEach(link => {
        link.style.opacity = '0.6';
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.style.opacity = '1';
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav, { passive: true });

// ===== Form submission =====
// const ctaForm = document.querySelector('.cta__form');

// if (ctaForm) {
//   ctaForm.addEventListener('submit', function(e) {
//     e.preventDefault();

//     const formData = new FormData(this);
//     const submitBtn = this.querySelector('button[type="submit"]');
//     const originalText = submitBtn.textContent;

//     submitBtn.textContent = 'Отправка...';
//     submitBtn.disabled = true;

//     fetch(this.action, {
//       method: 'POST',
//       body: formData,
//       headers: { 'Accept': 'application/json' }
//     })
//     .then(response => {
//       if (response.ok) {
//         this.innerHTML = `
//           <div class="cta__success">
//             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
//               <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
//               <polyline points="22 4 12 14.01 9 11.01"/>
//             </svg>
//             <h3 class="cta__success-title">Спасибо!</h3>
//             <p class="cta__success-text">Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время.</p>
//           </div>
//         `;
//       } else {
//         submitBtn.textContent = originalText;
//         submitBtn.disabled = false;
//         alert('Произошла ошибка при отправке. Пожалуйста, попробуйте ещё раз или свяжитесь через мессенджер.');
//       }
//     })
//     .catch(() => {
//       submitBtn.textContent = originalText;
//       submitBtn.disabled = false;
//       alert('Произошла ошибка при отправке. Пожалуйста, попробуйте ещё раз или свяжитесь через мессенджер.');
//     });
//   });
// }
