let position = { x: 0, y: 0 };
const paddleWidth = 8;
const paddleHeight = 30;
const velocity = 3;
let score = 0;

const top = 0;
const bottom = 150 - paddleHeight;

function moveUp() {
    position.y -= velocity; // move up
    if (position.y < top) position.y = top;
}

function moveDown() {
    position.y += velocity; // move down
    if (position.y > bottom) position.y = bottom;
}

const paddle = {
    score: () => score,
    width: () => paddleWidth,
    height: () => paddleHeight,
    position: () => position,
    incrementScore: (amount) => score += amount,
    decrementScore: (amount) => score - amount < 0 ? 0 : score -= amount,
    updatePaddle: function (keys) {
        if (keys['w']) moveUp();
        if (keys['s']) moveDown();
    },

    render: function (ctx) {
        ctx.fillStyle = 'white';

        // draw the paddle
        ctx.fillRect(position.x, position.y, paddleWidth, paddleHeight);
    }
}

// if(e.key === upKey || e.key === upKey.toUpperCase()) movePaddleUp();
// if(e.key === downKey || e.key === downKey.toUpperCase()) movePaddleDown();

export { paddle };