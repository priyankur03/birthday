function revealMemory() {
    document.getElementById("secretMemory").classList.remove("hidden");
  }
  
  // Heart particle animation
  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d");
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let hearts = [];
  
  function Heart(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 10 + 5;
    this.speedY = Math.random() * 1 + 0.5;
    this.opacity = Math.random();
  
    this.draw = function () {
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = "#ff4d6d";
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.bezierCurveTo(this.x + 10, this.y - 10, this.x + 20, this.y + 10, this.x, this.y + 20);
      ctx.bezierCurveTo(this.x - 20, this.y + 10, this.x - 10, this.y - 10, this.x, this.y);
      ctx.fill();
    };
  
    this.update = function () {
      this.y += this.speedY;
      if (this.y > canvas.height) {
        this.y = 0;
        this.x = Math.random() * canvas.width;
      }
    };
  }
  
  function initHearts() {
    for (let i = 0; i < 100; i++) {
      hearts.push(new Heart(Math.random() * canvas.width, Math.random() * canvas.height));
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(heart => {
      heart.update();
      heart.draw();
    });
    requestAnimationFrame(animate);
  }
  
  initHearts();
  animate();
  