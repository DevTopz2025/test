// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// Basic scroll reveal for sections
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.transform = 'none';
        e.target.style.opacity = '1';
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('section').forEach(sec => {
  sec.style.transform = 'translateY(24px)';
  sec.style.opacity = '0';
  sec.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(sec);
});