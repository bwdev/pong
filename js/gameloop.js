import Ball from './ball.js';
import Paddle from './paddle.js';

const fps = 60;
const interval = 1000 / fps;
let lastTime = (new Date()).getTime();
let currentTime = 0;
let delta = 0;
const player1 = new Paddle(1, 50, 10, 30, 'white', 'w', 's');
const player2 = new Paddle(289, 50, 10, 30, 'white', 'arrowup', 'arrowdown');
const ball = new Ball({ x: 150, y: 0 }, { x: 2.2, y: 2.3 }, 10);

// TODO: refactor to pub/sub model
const keys = {};
window.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

function update() {
    player1.updatePaddle(keys);
    player2.updatePaddle(keys);
    ball.updateBall(player1, player2);
}

function render(ctx) {
    // clear the canvas - only call this once per frame
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    player1.render(ctx);
    player2.render(ctx);
    ball.render(ctx);

    const player1El = document.getElementById('player1Score');
    const player2El = document.getElementById('player2Score');
    player1El.textContent = player1.score;
    player2El.textContent = player2.score;
}


export function gameLoop(ctx) {
    update();
    render(ctx);
    requestAnimationFrame(() => gameLoop(ctx));
}