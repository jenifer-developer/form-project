document.addEventListener('DOMContentLoaded', () => {
  // Password toggle logic
  const togglePassword = document.querySelector('#togglePassword');
  const passwordInput = document.querySelector('#password');
  const loginForm = document.querySelector('#loginForm');

  if (togglePassword) {
    togglePassword.addEventListener('click', () => {
      const isPassword = passwordInput.getAttribute('type') === 'password';
      passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
      togglePassword.classList.toggle('ri-eye-line');
      togglePassword.classList.toggle('ri-eye-off-line');
    });
  }
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.querySelector('#email').value;
      console.log('Login attempt:', email);
    });
  }

  // Interactive background canvas animation
  const canvas = document.getElementById('orbCanvas');
  const ctx = canvas.getContext('2d');

  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const mouse = { x: null, y: null };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });  class Orb {
    constructor() {
      this.radius = Math.random() * 120 + 80;
      this.x = Math.random() * (width - this.radius * 2) + this.radius;
      this.y = Math.random() * (height - this.radius * 2) + this.radius;
      this.vx = (Math.random() - 0.5) * 1.5;
      this.vy = (Math.random() - 0.5) * 1.5;
      
      const colors = [
        { inner: 'rgba(56, 189, 248, 0.6)', outer: 'rgba(56, 189, 248, 0)' },
        { inner: 'rgba(147, 51, 234, 0.5)', outer: 'rgba(147, 51, 234, 0)' },
        { inner: 'rgba(236, 72, 153, 0.5)', outer: 'rgba(236, 72, 153, 0)' },
        { inner: 'rgba(59, 130, 246, 0.6)', outer: 'rgba(59, 130, 246, 0)' }
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      gradient.addColorStop(0, this.color.inner);
      gradient.addColorStop(1, this.color.outer);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();    }

    update() {
      if (this.x + this.radius > width || this.x - this.radius < 0) {
        this.vx = -this.vx;
      }
      if (this.y + this.radius > height || this.y - this.radius < 0) {
        this.vy = -this.vy;
      }

      this.x += this.vx;
      this.y += this.vy;

      if (mouse.x && mouse.y) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 200) {
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * 1.5;
          this.y -= Math.sin(angle) * 1.5;
        }
      }

      this.draw();
    }
  }

  const orbs = [];
  for (let i = 0; i < 5; i++) {
    orbs.push(new Orb());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    orbs.forEach(orb => orb.update());
    requestAnimationFrame(animate);
  }

  animate();
});