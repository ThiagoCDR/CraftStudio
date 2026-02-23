import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
inject();

// ===== Mobile Menu Toggle =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger?.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav?.classList.toggle('open');
});

document.querySelectorAll('.header__link').forEach(link => {
  link.addEventListener('click', () => {
    burger?.classList.remove('active');
    nav?.classList.remove('open');
  });
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

// ===== Active Nav Highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header__link');

function updateActiveNav() {
  const scrollY = window.scrollY + 180;
  sections.forEach(section => {
    const id = section.getAttribute('id');
    const top = (section as HTMLElement).offsetTop;
    const height = (section as HTMLElement).offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNav);

// ===== Services Accordion =====
const serviceItems = document.querySelectorAll('.services__item');
serviceItems.forEach(item => {
  item.addEventListener('click', () => {
    serviceItems.forEach(i => i.classList.remove('services__item--active'));
    item.classList.add('services__item--active');
  });
});

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== Auto-Reveal =====
const autoRevealItems = document.querySelectorAll(
  '.services__layout, .portfolio__grid, .intro__content, .cta-box, .marquee'
);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      (entry.target as HTMLElement).style.opacity = '1';
      (entry.target as HTMLElement).style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

autoRevealItems.forEach(el => {
  (el as HTMLElement).style.opacity = '0';
  (el as HTMLElement).style.transform = 'translateY(24px)';
  (el as HTMLElement).style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  sectionObserver.observe(el);
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Chat Widget =====
const chatWidget = document.getElementById('chat-widget');
const chatToggle = document.getElementById('chat-toggle');
const chatClose = document.getElementById('chat-close');

function toggleChat() {
  chatWidget?.classList.toggle('active');
}

chatToggle?.addEventListener('click', toggleChat);
chatClose?.addEventListener('click', toggleChat);

const chatOptionBtns = document.querySelectorAll('.chat-option-btn');
chatOptionBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const message = btn.getAttribute('data-wp');
    if (message) {
      const whatsappUrl = `https://wa.me/5548996793223?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  });
});
