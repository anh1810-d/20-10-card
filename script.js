const openBtn = document.getElementById('open-btn');
const envelope = document.getElementById('envelope');
const music = document.getElementById('bg-music');

openBtn.addEventListener('click', () => {
  envelope.querySelector('.flap').style.transform = 'rotateX(180deg)';
  setTimeout(() => {
    envelope.querySelector('.letter').style.top = '0';
  }, 800);
  openBtn.style.display = 'none';
  setTimeout(() => {
    music.play().catch(() => {});
    startHearts();
  }, 2000);
});

function startHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '??';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.animationDuration = 4 + Math.random() * 3 + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }, 600);
}
