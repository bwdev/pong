
const position = { x: 10, y: 0 };
const velocity = { x: 2.2, y: 2.3 };
const size = 10;
const scoreIncrementer = 10;

const handleCollisionWithTopAndBottom = (ball) => {
    if (ball.position.y <= 0 || (ball.position.y + ball.size) >= 150) {
        ball.velocity.y = ball.velocity.y * -1;
    }
}

const handleCollisionWithPaddles = (ball, paddle1, paddle2) => {
    if (ball.position.x < (paddle1.position.x) &&
        ball.position.y + ball.size > paddle1.position.y &&
        ball.position.y < (paddle1.position.y + paddle1.height)) {
        console.log('Collision with left paddle');
        // paddle1.incrementScore(scoreIncrementer);
        paddle1.score += scoreIncrementer;
        ball.position.x = paddle1.position.x; // Adjust position to avoid sticking
        ball.velocity.x = -ball.velocity.x;
    }

    if (ball.position.x > paddle2.position.x &&
        ball.position.y + ball.size > paddle2.position.y &&
        ball.position.y < (paddle2.position.y + paddle2.height)) {
        console.log('Collision with right paddle');
        // paddle2.incrementScore(scoreIncrementer);
        paddle2.score += scoreIncrementer;
        ball.position.x = paddle2.position.x; // Adjust position to avoid sticking
        ball.velocity.x = -ball.velocity.x;

    }
}

const updateDebugInfo = () => {
    const debugElement = document.getElementById('debug');
    debugElement.innerText = `Ball Position: (${position.x}, ${position.y})`;
}


const decrementScoreForMissedPaddle = (ball,paddle1, paddle2) => {
    if (ball.position.x < 0) {
        // Ball missed the left paddle
        // paddle1.decrementScore(scoreIncrementer);
        paddle1.score = paddle1.score - scoreIncrementer < 0 ? 0 : paddle1.score - scoreIncrementer;
        paddle1.resetPosition();

        ball.position.x = 150; // reset ball position to center
        ball.position.y = 75;  // reset ball position to center
    }

    if (ball.position.x >= 300) {
        // Ball missed the right paddle
        // paddle2.decrementScore(scoreIncrementer);
        paddle2.score = paddle2.score - scoreIncrementer < 0 ? 0 : paddle2.score - scoreIncrementer;
        paddle2.resetPosition();

        ball.position.x = 150; // reset ball position to center
        ball.position.y = 75;  // reset ball position to center
    }
}


class Ball {
    constructor(position, velocity, size) {
        this.position = position;
        this.velocity = velocity;
        this.size = size;
    }

    updateBall(leftPaddle, rightPaddle) {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        handleCollisionWithTopAndBottom(this);
        handleCollisionWithPaddles(this, leftPaddle, rightPaddle);
        decrementScoreForMissedPaddle(this, leftPaddle, rightPaddle);

        // updateDebugInfo();
    }

    render(ctx) {
        ctx.fillStyle = 'white';

        // draw the ball
        ctx.beginPath();
        ctx.arc(this.position.x + this.size / 2, this.position.y + this.size / 2, this.size / 2, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.closePath();
    }
}

export default Ball;