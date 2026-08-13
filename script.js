const surpriseButton = document.getElementById('surpriseButton');
const surprise = document.getElementById('birthdaySurprise');
const particles = document.getElementById('celebrationParticles');

function createCelebration() {
  const symbols = ['♥', '♡', '✦', '✧', '•'];

  for (let i = 0; i < 24; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${5 + Math.random() * 90}%`;
    particle.style.fontSize = `${12 + Math.random() * 16}px`;
    particle.style.setProperty('--duration', `${2.5 + Math.random() * 2.4}s`);
    particle.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
    particle.style.setProperty('--spin', `${-130 + Math.random() * 260}deg`);
    particle.style.animationDelay = `${Math.random() * 0.7}s`;
    particles.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }
}

surpriseButton.addEventListener('click', () => {
  const isOpen = surprise.classList.toggle('is-open');
  surprise.setAttribute('aria-hidden', String(!isOpen));
  surpriseButton.setAttribute('aria-expanded', String(isOpen));
  surpriseButton.querySelector('span').textContent = isOpen ? 'A little love for you' : 'Open Your Surprise';

  if (isOpen) {
    createCelebration();
    setTimeout(() => surprise.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }
});