const canvas = document.querySelector("#buildCanvas");
const ctx = canvas.getContext("2d");
const form = document.querySelector(".signup-form");
const message = document.querySelector(".form-message");

const colors = ["#ff3348", "#146bff", "#ffd84a", "#24c979", "#ffffff"];
let blocks = [];

function resizeCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(canvas.offsetWidth * pixelRatio);
  canvas.height = Math.floor(canvas.offsetHeight * pixelRatio);
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  makeBlocks();
}

function makeBlocks() {
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  const count = Math.max(18, Math.floor(width / 42));

  blocks = Array.from({ length: count }, (_, index) => {
    const size = 32 + Math.random() * 56;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size,
      color: colors[index % colors.length],
      speed: 0.18 + Math.random() * 0.42,
      tilt: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.01
    };
  });
}

function drawBlock(block) {
  const depth = block.size * 0.24;

  ctx.save();
  ctx.translate(block.x, block.y);
  ctx.rotate(block.tilt);
  ctx.fillStyle = block.color;
  ctx.strokeStyle = "rgba(22, 24, 31, 0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-block.size / 2, -block.size / 2, block.size, block.size, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
  ctx.beginPath();
  ctx.moveTo(block.size / 2, -block.size / 2 + 8);
  ctx.lineTo(block.size / 2 + depth, -block.size / 2 + depth);
  ctx.lineTo(block.size / 2 + depth, block.size / 2 + depth);
  ctx.lineTo(block.size / 2, block.size / 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

  for (const block of blocks) {
    block.y += block.speed;
    block.tilt += block.spin;

    if (block.y - block.size > canvas.offsetHeight) {
      block.y = -block.size;
      block.x = Math.random() * canvas.offsetWidth;
    }

    drawBlock(block);
  }

  requestAnimationFrame(animate);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(form).get("builder-name").trim();
  message.textContent = name
    ? `${name}, your Build Day spot is ready. Time to make something awesome.`
    : "Add your Roblox name to save your Build Day spot.";
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animate();
