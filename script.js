// Common script for all pages
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const mobileToggle = document.getElementById('mobileToggle');

// Set active nav link based on current page
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.remove('active');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Mobile menu toggle
if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// Navbar scroll effect
function handleScroll() {
  const scrollPos = window.scrollY;
  navbar.classList.toggle('scrolled', scrollPos > 40);
}

window.addEventListener('scroll', handleScroll);

// Fade animation on scroll
const fadeEls = document.querySelectorAll('.fade-up');

function handleFade() {
  fadeEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleFade);
window.addEventListener('load', () => {
  setActiveNavLink();
  handleScroll();
  handleFade();
});

// Counter animation for stats
const counters = document.querySelectorAll('.counter');

function animateCounters() {
  counters.forEach((counter) => {
    const update = () => {
      const target = +counter.dataset.target;
      const count = +counter.innerText;
      const increment = Math.ceil(target / 120);
      if (count < target) {
        counter.innerText = count + increment;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight && counter.innerText === '0') {
      update();
    }
  });
}

window.addEventListener('scroll', animateCounters);

// Hero slider for home page
const heroSlides = document.querySelectorAll('.hero-slide');

if (heroSlides.length > 0) {
  let currentHeroIndex = 0;

  function updateHero() {
    heroSlides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentHeroIndex);
    });
  }

  function nextHero() {
    currentHeroIndex = (currentHeroIndex + 1) % heroSlides.length;
    updateHero();
  }

  window.addEventListener('load', () => {
    updateHero();
    setInterval(nextHero, 6000);
  });
}

// Testimonials slider
const testimonialText = document.getElementById('testimonialText');
const clientName = document.getElementById('clientName');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');

const testimonials = [
  {
    name: 'Evan Morgan',
    text: 'Choudhary RealEstate helped us find our perfect family home in record time. Their guidance made every step effortless and enjoyable.'
  },
  {
    name: 'Sophia Turner',
    text: 'The team delivered exceptional insight and attention to detail. I felt supported at every step of the purchase.'
  },
  {
    name: 'Noah Brooks',
    text: 'Professional, responsive, and deeply knowledgeable. They made investing in real estate easier than I expected.'
  }
];

let currentTestimonial = 0;

if (testimonialText && clientName) {
  function updateTestimonial(index) {
    currentTestimonial = index;
    const testimonial = testimonials[index];
    testimonialText.textContent = testimonial.text;
    clientName.textContent = testimonial.name;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      const nextIndex = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
      updateTestimonial(nextIndex);
    });

    nextBtn.addEventListener('click', () => {
      const nextIndex = (currentTestimonial + 1) % testimonials.length;
      updateTestimonial(nextIndex);
    });

    window.addEventListener('load', () => {
      updateTestimonial(0);
    });
  }
}

// Property filtering
const searchButton = document.getElementById('searchButton');
const queryInput = document.getElementById('query');
const locationSelect = document.getElementById('location');
const typeSelect = document.getElementById('type');
const priceSelect = document.getElementById('price');
const propertyCards = document.querySelectorAll('.property-card');

const priceRanges = {
  '$250k - $500k': [250000, 500000],
  '$500k - $1M': [500000, 1000000],
  '$1M - $2M': [1000000, 2000000],
  '$2M+': [2000000, Infinity]
};

function normalizeText(text) {
  return String(text).trim().toLowerCase();
}

function parsePrice(priceText) {
  const value = String(priceText).replace(/[₹$,\s]/g, '').toUpperCase();
  if (value.includes('M')) return parseFloat(value.replace('M', '')) * 1000000;
  if (value.includes('K')) return parseFloat(value.replace('K', '')) * 1000;
  return parseFloat(value) || 0;
}

function filterProperties() {
  const query = normalizeText(queryInput.value);
  const locationValue = normalizeText(locationSelect.value);
  const typeValue = normalizeText(typeSelect.value);
  const priceValue = priceSelect.value;
  const range = priceRanges[priceValue] || [0, Infinity];

  propertyCards.forEach((card) => {
    const title = normalizeText(card.querySelector('.property-title').textContent);
    const type = normalizeText(card.dataset.type || card.querySelector('.property-label').textContent);
    const location = normalizeText(card.dataset.location || card.querySelector('.property-meta span').textContent);
    const price = parsePrice(card.dataset.price || card.querySelector('.property-meta span:nth-child(2)').textContent);

    const matchesQuery =
      !query ||
      title.includes(query) ||
      type.includes(query) ||
      location.includes(query);

    const matchesLocation = !locationValue || location.includes(locationValue);
    const matchesType = !typeValue || type.includes(typeValue);
    const matchesPrice = price >= range[0] && price <= range[1];

    card.style.display = matchesQuery && matchesLocation && matchesType && matchesPrice ? '' : 'none';
  });
}

if (searchButton) {
  searchButton.addEventListener('click', filterProperties);
}

// Contact form validation
const contactSubmit = document.getElementById('contactSubmit');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactPhone = document.getElementById('contactPhone');
const contactMessage = document.getElementById('contactMessage');

function validateName(name) {
  name = name.trim();
  if (!name) return { valid: false, message: 'Name is required.' };
  if (name.length < 2) return { valid: false, message: 'Name must be at least 2 characters.' };
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return { valid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes.' };
  return { valid: true, message: '' };
}

function validateEmail(email) {
  email = email.trim();
  if (!email) return { valid: false, message: 'Email is required.' };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return { valid: false, message: 'Please enter a valid email address.' };
  return { valid: true, message: '' };
}

function validatePhone(phone) {
  phone = phone.trim();
  if (!phone) return { valid: false, message: 'Phone number is required.' };
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  if (!phoneRegex.test(phone)) return { valid: false, message: 'Please enter a valid phone number.' };
  return { valid: true, message: '' };
}

function validateMessage(message) {
  message = message.trim();
  if (!message) return { valid: false, message: 'Message is required.' };
  if (message.length < 10) return { valid: false, message: 'Message must be at least 10 characters.' };
  return { valid: true, message: '' };
}

function clearErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach(el => el.classList.remove('show'));
  const inputs = document.querySelectorAll('.form-grid input, .form-grid textarea');
  inputs.forEach(el => el.classList.remove('error'));
}

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorElement = document.getElementById(errorId);
  if (input && errorElement) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
}

function handleContactSubmit() {
  clearErrors();
  
  const nameValidation = validateName(contactName.value);
  const emailValidation = validateEmail(contactEmail.value);
  const phoneValidation = validatePhone(contactPhone.value);
  const messageValidation = validateMessage(contactMessage.value);

  let isValid = true;

  if (!nameValidation.valid) {
    showError('contactName', 'nameError', nameValidation.message);
    isValid = false;
  }

  if (!emailValidation.valid) {
    showError('contactEmail', 'emailError', emailValidation.message);
    isValid = false;
  }

  if (!phoneValidation.valid) {
    showError('contactPhone', 'phoneError', phoneValidation.message);
    isValid = false;
  }

  if (!messageValidation.valid) {
    showError('contactMessage', 'messageError', messageValidation.message);
    isValid = false;
  }

  if (!isValid) return;

  alert(`Thank you, ${contactName.value.trim()}! Your message has been received. We will contact you soon.`);
  contactName.value = '';
  contactEmail.value = '';
  contactPhone.value = '';
  contactMessage.value = '';
  clearErrors();
}

if (contactSubmit) {
  contactSubmit.addEventListener('click', handleContactSubmit);
}

// Home quick-search helper
const homeSearchButton = document.querySelector('.quick-search .btn');
if (homeSearchButton) {
  homeSearchButton.addEventListener('click', () => {
    const query = document.getElementById('homeQuery')?.value?.trim() || '';
    const location = document.getElementById('homeLocation')?.value || '';
    const type = document.getElementById('homeType')?.value || '';
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (location && location !== 'Any Location') params.set('location', location);
    if (type && type !== 'Any Type') params.set('type', type);
    homeSearchButton.href = 'properties.html' + (params.toString() ? '?' + params.toString() : '');
  });
}

// Read search parameters on the Properties page.
if (queryInput && locationSelect && typeSelect) {
  const params = new URLSearchParams(window.location.search);
  if (params.get('q')) queryInput.value = params.get('q');
  if (params.get('location')) locationSelect.value = params.get('location');
  if (params.get('type')) typeSelect.value = params.get('type');
}
