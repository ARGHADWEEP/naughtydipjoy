const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const bgMusic = document.getElementById("bgMusic");
const hitSound = document.getElementById("hitSound");

const birdImg = new Image();
birdImg.src = "bird.png";

let gameStarted = false;
let gameOver = false;
let frame = 0;

// Bird
const bird = {
  x: 80,
  y: 250,
  width: 40,
  height: 30,
  gravity: 0.5,
  lift: -8,
  velocity: 0
};

// Pipes
const pipeWidth = 60;
const pipeGap = 150;
let pipes = [];

// Controls
document.addEventListener("keydown", startOrFlap);
document.addEventListener("click", startOrFlap);

function startOrFlap() {
  if (!gameStarted) {
    gameStarted = true;
    bgMusic.currentTime = 0;
    bgMusic.play();
  }

  if (!gameOver) {
    bird.velocity = bird.lift;
  }
}

// Game loop
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (gameStarted && !gameOver) {
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    updatePipes();
    checkCollision();
  }

  drawPipes();
  drawBird();
  drawText();

  frame++;
  requestAnimationFrame(update);
}

// Draw bird
function drawBird() {
  ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
}

// Pipes logic
function updatePipes() {
  if (frame % 90 === 0) {
    const topHeight = Math.random() * 250 + 50;
    pipes.push({
      x: canvas.width,
      top: topHeight,
      bottom: topHeight + pipeGap
    });
  }

  pipes.forEach(pipe => pipe.x -= 2);
  pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);
}

function drawPipes() {
  ctx.fillStyle = "#228B22";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, pipe.bottom, pipeWidth, canvas.height);
  });
}

// Collision
function checkCollision() {
  if (bird.y + bird.height > canvas.height || bird.y < 0) {
    endGame();
  }

  pipes.forEach(pipe => {
    if (
      bird.x < pipe.x + pipeWidth &&
      bird.x + bird.width > pipe.x &&
      (bird.y < pipe.top || bird.y + bird.height > pipe.bottom)
    ) {
      endGame();
    }
  });
}

// End game
function endGame() {
  if (gameOver) return;

  gameOver = true;
  bgMusic.pause();
  hitSound.currentTime = 0;
  hitSound.play();

  setTimeout(resetGame, 1500);
}

// Reset game
function resetGame() {
  pipes = [];
  bird.y = 250;
  bird.velocity = 0;
  frame = 0;
  gameOver = false;
  gameStarted = false;
}

// Text
function drawText() {
  ctx.fillStyle = "#000";
  ctx.font = "20px Arial";

  if (!gameStarted) {
    ctx.fillText("Click or Press Any Key to Start", 50, 300);
  }

  if (gameOver) {
    ctx.fillStyle = "red";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over!", 120, 280);
  }
}

update();
