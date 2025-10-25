const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let hearts = [];
let explosion = false;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

function drawHeart(x, y, size, color, shadow = true) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
  ctx.bezierCurveTo(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
  ctx.closePath();
  ctx.fillStyle = color;
  if (shadow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 30;
  } else {
    ctx.shadowBlur = 0;
  }
  ctx.fill();
}

let scale = 1;
let growing = true;

class FallingHeart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -50;
    this.size = Math.random() * 15 + 10;
    this.speedY = Math.random() * 2 + 1;
    this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
  }
  update() {
    this.y += this.speedY;
    if (this.y > canvas.height + 50) {
      this.y = Math.random() * -50;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    drawHeart(this.x, this.y, this.size, this.color, false);
  }
}

function createExplosion(x, y) {
  for (let i = 0; i < 40; i++) {
    particles.push({
      x,
      y,
      size: Math.random() * 8 + 2,
      speedX: (Math.random() - 0.5) * 10,
      speedY: (Math.random() - 0.5) * 10,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      life: 1.0
    });
  }
  explosion = true;
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 - 50;

  if (growing) scale += 0.01;
  else scale -= 0.01;
  if (scale > 1.3 || scale < 1) growing = !growing;

  if (!explosion) {
    drawHeart(centerX, centerY, 100 * scale, "#ff007f");
  }

  // Explosion particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.speedX;
    p.y += p.speedY;
    p.life -= 0.02;
    drawHeart(p.x, p.y, p.size, p.color, false);
    if (p.life <= 0) {
      particles.splice(i, 1);
      i--;
    }
  }

  // Infinite falling hearts
  hearts.forEach((h) => {
    h.update();
    h.draw();
  });

  requestAnimationFrame(animate);
}

canvas.addEventListener("click", (e) => {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2 - 50;
  createExplosion(cx, cy);
  for (let i = 0; i < 60; i++) {
    hearts.push(new FallingHeart());
  }
});

animate();
