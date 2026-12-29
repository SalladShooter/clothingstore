const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroImage = document.querySelector('.hero-img');

const speed = 0.5;

function parallax() {
  const scroll = Math.min(
    window.scrollY,
    hero.offsetHeight
  );

  const offset = scroll * (1 - speed);

  heroContent.style.transform =
    `translateY(${offset/1.3}px)`;

  heroImage.style.transform =
    `translateY(${offset}px)`;
}

window.addEventListener('scroll', () => {
  requestAnimationFrame(parallax);
}, {
  passive: true
});

parallax();