const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [];
let direction = { x: 1, y: 0 };
let food = { x: 0, y: 0 };
let score = 0;
let gameOver = false;
let gameInterval;

function resetGame() {
  const startX = Math.floor(tileCount / 2);
  const startY = Math.floor(tileCount / 2);
  snake = [
    { x: startX, y: startY },
    { x: startX - 1, y: startY },
    { x: startX - 2, y: startY }
  ];
  direction = { x: 1, y: 0 };
  score = 0;
  gameOver = false;
  scoreElement.textContent = score;
  placeFood();
  clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, 100);
}

function placeFood() {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  } while (snake.some(segment => segment.x === position.x && segment.y === position.y));

  food = position;
}

function drawBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#08101f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(36, 217, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function drawSnake() {
  snake.forEach((segment, index) => {
    const x = segment.x * gridSize;
    const y = segment.y * gridSize;
    ctx.fillStyle = index === 0 ? '#f6ff6e' : '#fff7a2';
    ctx.fillRect(x + 2, y + 2, gridSize - 4, gridSize - 4);
    ctx.strokeStyle = '#24d9ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 2, gridSize - 4, gridSize - 4);
  });
}

function drawFood() {
  const x = food.x * gridSize;
  const y = food.y * gridSize;
  ctx.fillStyle = '#24d9ff';
  ctx.beginPath();
  ctx.arc(x + gridSize / 2, y + gridSize / 2, gridSize / 2 - 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = '#24d9ff';
  ctx.shadowBlur = 16;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function updateSnake() {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreElement.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }
}

function checkCollisions() {
  const head = snake[0];
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    return true;
  }
  for (let i = 1; i < snake.length; i += 1) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      return true;
    }
  }
  return false;
}

function drawGameOver() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#f6ff6e';
  ctx.font = 'bold 44px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 20);
  ctx.fillStyle = '#24d9ff';
  ctx.font = '22px Inter, sans-serif';
  ctx.fillText('Tekan tombol mulai lagi untuk bermain', canvas.width / 2, canvas.height / 2 + 28);
}

function gameLoop() {
  if (gameOver) {
    drawGameOver();
    return;
  }

  drawBoard();
  drawFood();
  updateSnake();
  drawSnake();

  if (checkCollisions()) {
    gameOver = true;
  }
}

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'ArrowUp' || key === 'w' || key === 'W') {
    if (direction.y !== 1) direction = { x: 0, y: -1 };
  }
  if (key === 'ArrowDown' || key === 's' || key === 'S') {
    if (direction.y !== -1) direction = { x: 0, y: 1 };
  }
  if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
    if (direction.x !== 1) direction = { x: -1, y: 0 };
  }
  if (key === 'ArrowRight' || key === 'd' || key === 'D') {
    if (direction.x !== -1) direction = { x: 1, y: 0 };
  }
});

restartButton.addEventListener('click', () => {
  resetGame();
});

resetGame();
