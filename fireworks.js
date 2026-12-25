/**
 * Canvas-based fireworks animation.
 * Ye tab bhi chalta hai jab background video missing ho.
 * Sabhi pages par automatic load hota hai.
 */
(function () {
  const canvas = document.getElementById('fireworksCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  window.addEventListener('resize', () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
  });

  // ---- Fireworks particles ----
  const particles = [];
  const colors = ['#ffd966', '#ffb347', '#ff8c42', '#ff5e5e', '#ff6ec7', '#7dffa8', '#7dd3ff', '#c084fc'];

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 2.5 + 1;
      this.gravity = 0.05;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(this.alpha, 0);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ---- Rocket (pataka bomb) ----
  class Rocket {
    constructor(x, targetY) {
      this.x = x;
      this.y = H;
      this.targetY = targetY;
      this.vx = (Math.random() - 0.5) * 2;
      this.vy = -(Math.random() * 5 + 10);
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.trail = [];
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 8) this.trail.shift();

      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.15; // gravity slowdown

      if (this.vy >= 0 || this.y <= this.targetY) {
        this.explode();
        return false;
      }
      return true;
    }

    explode() {
      const count = 50 + Math.floor(Math.random() * 30);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(this.x, this.y, this.color));
      }
    }

    draw() {
      // Draw trail
      ctx.save();
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      this.trail.forEach((t, i) => {
        if (i === 0) ctx.moveTo(t.x, t.y);
        else ctx.lineTo(t.x, t.y);
      });
      ctx.stroke();
      ctx.restore();

      // Draw rocket head
      ctx.save();
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const rockets = [];

  // Launch a rocket periodically
  function launchRocket() {
    const x = Math.random() * W;
    const targetY = Math.random() * (H * 0.4) + H * 0.1;
    rockets.push(new Rocket(x, targetY));
  }

  // Auto-launch every 400–900 ms
  setInterval(launchRocket, 500);
  // Initial burst
  launchRocket();
  setTimeout(launchRocket, 200);
  setTimeout(launchRocket, 400);

  // ---- Animation loop ----
  function loop() {
    // Clear with slight trail effect
    ctx.fillStyle = 'rgba(11, 13, 23, 0.15)';
    ctx.fillRect(0, 0, W, H);

    // Update rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const alive = rockets[i].update();
      rockets[i].draw();
      if (!alive) rockets.splice(i, 1);
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }

    requestAnimationFrame(loop);
  }

  loop();

  // ---- Click anywhere → extra firework ----
  window.addEventListener('click', (e) => {
    if (e.target.closest('a, button, input, textarea, select')) return;
    // Launch a rocket near the click
    const targetY = e.clientY;
    rockets.push(new Rocket(e.clientX, targetY));
  });
})();