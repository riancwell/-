<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mobile Jump Game</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: linear-gradient(to bottom, #89CFF0, #1E90FF);
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }

    .game-container {
      width: 95%;
      max-width: 400px;
      background: white;
      padding: 20px;
      border-radius: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      text-align: center;
    }

    canvas {
      width: 100%;
      background: #fff;
      border-radius: 15px;
      border: 2px solid #333;
      touch-action: none;
    }

    button {
      margin-top: 15px;
      padding: 15px;
      width: 100%;
      font-size: 18px;
      border: none;
      border-radius: 15px;
      background: #1E90FF;
      color: white;
      cursor: pointer;
    }

    button:hover {
      opacity: 0.9;
    }

    .score {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="game-container">
    <h2>Mobile Jump Game</h2>
    <div class="score">
      <span id="score">Score: 0</span>
      <span id="highScore">High: 0</span>
    </div>
    <canvas id="gameCanvas" height="250"></canvas>
    <button onclick="startGame()">Start / Restart</button>
    <p style="font-size:12px;color:gray;">Tap screen to jump. Avoid red blocks.</p>
  </div>

  <script>
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = canvas.offsetWidth;

    let player = { x: 40, y: 190, size: 25, dy: 0, gravity: 0.8, jump: -13 };
    let obstacle = { x: canvas.width, y: 200, width: 25, height: 50, speed: 5 };

    let score = 0;
    let highScore = 0;
    let running = false;

    function drawPlayer() {
      ctx.fillStyle = "black";
      ctx.fillRect(player.x, player.y, player.size, player.size);
    }

    function drawObstacle() {
      ctx.fillStyle = "red";
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    }

    function update() {
      if (!running) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      player.dy += player.gravity;
      player.y += player.dy;

      if (player.y > canvas.height - 60) {
        player.y = canvas.height - 60;
        player.dy = 0;
      }

      obstacle.x -= obstacle.speed;

      if (obstacle.x < -obstacle.width) {
        obstacle.x = canvas.width;
        obstacle.speed += 0.3;
        score++;
        document.getElementById("score").innerText = "Score: " + score;
      }

      if (
        player.x < obstacle.x + obstacle.width &&
        player.x + player.size > obstacle.x &&
        player.y < obstacle.y + obstacle.height &&
        player.y + player.size > obstacle.y
      ) {
        running = false;
        highScore = Math.max(highScore, score);
        document.getElementById("highScore").innerText = "High: " + highScore;
        return;
      }

      drawPlayer();
      drawObstacle();

      requestAnimationFrame(update);
    }

    function jump() {
      if (player.dy === 0) {
        player.dy = player.jump;
      }
    }

    function startGame() {
      player.y = canvas.height - 60;
      player.dy = 0;
      obstacle.x = canvas.width;
      obstacle.speed = 5;
      score = 0;
      document.getElementById("score").innerText = "Score: 0";
      running = true;
      update();
    }

    canvas.addEventListener("touchstart", jump);
    canvas.addEventListener("click", jump);
  </script>
</body>
</html>
