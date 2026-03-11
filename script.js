const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const box = 20;

let snake = [];
let direction = "RIGHT";
let food = {};
let score = 0;
let highScore = localStorage.getItem("snakeHighScore") || 0;
let gameInterval = null;
let paused = false;

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");

highScoreDisplay.textContent = "High Score: " + highScore;

// Controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

startBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", togglePause);

function startGame() {
    snake = [{ x: 9 * box, y: 10 * box }];
    direction = "RIGHT";
    food = spawnFood();
    score = 0;
    scoreDisplay.textContent = "Score: 0";
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(draw, 150);
    paused = false;
}

function togglePause() {
    if (paused) {
        gameInterval = setInterval(draw, 150);
        paused = false;
        pauseBtn.textContent = "Pause";
    } else {
        clearInterval(gameInterval);
        paused = true;
        pauseBtn.textContent = "Resume";
    }
}

function spawnFood() {
    return {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
}

function draw() {
    // Background
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#0f0" : "#00ff00";
        ctx.fillRect(segment.x, segment.y, box, box);
        ctx.strokeStyle = "#000";
        ctx.strokeRect(segment.x, segment.y, box, box);
    });

    // Food
    ctx.fillStyle = "#f00";
    ctx.fillRect(food.x, food.y, box, box);

    // Move snake
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    // Check collision with food
    if (headX === food.x && headY === food.y) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        food = spawnFood();
    } else {
        snake.pop();
    }

    // Add new head
    const newHead = { x: headX, y: headY };

    // Check collision with walls or self
    if (
        headX < 0 || headX >= canvas.width ||
        headY < 0 || headY >= canvas.height ||
        snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
    ) {
        clearInterval(gameInterval);
        if (score > highScore) {
            highScore = score;
            localStorage.setItem("snakeHighScore", highScore);
            highScoreDisplay.textContent = "High Score: " + highScore;
        }
        alert("Game Over! Score: " + score);
        return;
    }

    snake.unshift(newHead);
}