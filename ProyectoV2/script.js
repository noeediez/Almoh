// Section reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section').forEach(sec => observer.observe(sec));

// Animated counters
function animateCounter(el, target, duration) {
  let start = 0;
  const step = Math.max(1, Math.ceil(target / (duration / 16)));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = '+' + start.toLocaleString('es-AR');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter-num').forEach(num => {
        const target = parseInt(num.dataset.target, 10);
        animateCounter(num, target, 1800);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const numerosSection = document.getElementById('numeros');
if (numerosSection) counterObserver.observe(numerosSection);
