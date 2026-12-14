document.addEventListener('DOMContentLoaded', () => {
  const bgMusic = document.getElementById('bg-music');
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const openCardBtn = document.getElementById('open-card-btn');
  const toggleMusicBtn = document.getElementById('toggle-music-btn');
  const musicStatusText = document.getElementById('music-status-text');
  const balloonsContainer = document.getElementById('balloons-container');

  function updateMusicUI(isPlaying, customStatus = '') {
    if (toggleMusicBtn) {
      toggleMusicBtn.textContent = isPlaying ? '⏸️ Pause Lagu' : '▶️ Play Lagu';
    }
    if (musicStatusText) {
      if (customStatus) {
        musicStatusText.textContent = customStatus;
      } else {
        musicStatusText.textContent = isPlaying ? 'Diputar' : 'Dijeda';
      }
    }
  }

  function playMusic() {
    if (!bgMusic) return;
    bgMusic.muted = false;
    bgMusic.volume = 1.0;

    const promise = bgMusic.play();
    if (promise && typeof promise.then === 'function') {
      promise
        .then(() => {
          updateMusicUI(true, 'Diputar');
        })
        .catch((err) => {
          const reason = err && err.name ? err.name : 'Gagal';
          updateMusicUI(false, reason);
        });
    }
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    updateMusicUI(false, 'Dijeda');
  }

  if (bgMusic) {
    bgMusic.addEventListener('play', () => updateMusicUI(true, 'Diputar'));
    bgMusic.addEventListener('pause', () => updateMusicUI(false, 'Dijeda'));
    bgMusic.addEventListener('error', () => {
      updateMusicUI(false, 'File tidak terbaca');
    });
  }

  if (toggleMusicBtn && bgMusic) {
    toggleMusicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        playMusic();
      } else {
        pauseMusic();
      }
    });
  }

  if (openCardBtn) {
    openCardBtn.addEventListener('click', () => {
      if (welcomeOverlay) {
        welcomeOverlay.classList.add('hide');
        welcomeOverlay.style.setProperty('display', 'none', 'important');
        welcomeOverlay.style.setProperty('visibility', 'hidden', 'important');
        welcomeOverlay.style.setProperty('pointer-events', 'none', 'important');
      }
      playMusic();
      launchConfetti(140);
    });
  }

  // --- BALON MELAYANG (TEMA BIRU) ---
  const balloonColors = ['#3b82f6', '#38bdf8', '#60a5fa', '#2563eb', '#7dd3fc'];
  if (balloonsContainer) {
    for (let i = 0; i < 14; i++) {
      const balloon = document.createElement('div');
      balloon.className = 'balloon';
      balloon.style.left = `${Math.random() * 94}%`;
      balloon.style.backgroundColor = balloonColors[i % balloonColors.length];
      balloon.style.animationDuration = `${8 + Math.random() * 7}s`;
      balloon.style.animationDelay = `${Math.random() * 5}s`;
      balloonsContainer.appendChild(balloon);
    }
  }

  // --- ANIMASI KONFETI (TEMA BIRU) ---
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function launchConfetti(amount = 100) {
    if (!canvas) return;
    const colors = ['#2563eb', '#0ea5e9', '#38bdf8', '#60a5fa', '#1d4ed8'];
    for (let i = 0; i < amount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 100,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: 2.5 + Math.random() * 4,
        speedX: -2 + Math.random() * 4,
        rotation: Math.random() * 360
      });
    }
  }

  function animateConfetti() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += 4;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();

        if (p.y > canvas.height + 20) {
          particles.splice(idx, 1);
        }
      });
    }
    requestAnimationFrame(animateConfetti);
  }
  animateConfetti();
});