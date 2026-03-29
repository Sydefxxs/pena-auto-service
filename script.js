// ===========================
//  PENA AUTO SERVICE — SCRIPT
// ===========================

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Set minimum appointment date to today
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// Disable weekends in date picker (Sat = 6, Sun = 0)
dateInput.addEventListener('input', () => {
  const selected = new Date(dateInput.value + 'T00:00:00');
  const day = selected.getDay();
  if (day === 0 || day === 6) {
    dateInput.setCustomValidity('We are closed on weekends. Please select Monday–Friday.');
    dateInput.reportValidity();
    dateInput.value = '';
  } else {
    dateInput.setCustomValidity('');
  }
});

// Appointment form submit
const apptForm = document.getElementById('apptForm');
const formSuccess = document.getElementById('formSuccess');

apptForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic validation
  const required = apptForm.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#e02020';
      valid = false;
    } else {
      field.style.borderColor = '';
    }
  });

  if (!valid) return;

  // Simulate submission (replace with Firebase / EmailJS / backend later)
  const btn = apptForm.querySelector('.btn-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.display = 'none';
    formSuccess.classList.add('show');
    apptForm.reset();

    // Scroll to success message
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 1200);
});

// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to cards and content blocks
const animateEls = document.querySelectorAll(
  '.service-card, .review-card, .about-text, .about-img-wrap, .contact-item'
);

animateEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
  observer.observe(el);
});
