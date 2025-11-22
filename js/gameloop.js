import { ball } from './ball.js';
import { paddle } from './paddle.js';

const fps = 60;
const interval = 1000 / fps;
let lastTime = (new Date()).getTime();
let currentTime = 0;
let delta = 0;

// TODO: refactor to pub/sub model
const keys = {};
window.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

function update() {
    paddle.updatePaddle(keys);
    ball.updateBall(paddle);


}

function render(ctx) {
    // clear the canvas - only call this once per frame
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    paddle.render(ctx);
    ball.render(ctx);
}


export function gameLoop(ctx) {
    update();
    render(ctx);
    requestAnimationFrame(() => gameLoop(ctx));
}