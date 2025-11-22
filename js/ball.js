
const position = { x: 10, y: 0 };
const velocity = { x: 2.2, y: 2.3 };
const size = 10;
const scoreIncrementer = 10;

const handleCollisionWithTopAndBottom = () => {
    if (position.y <= 0 || (position.y + size) >= 150) {
        velocity.y = velocity.y * -1;
    }
}

const handleCollisionWithPaddles = (paddle1, paddle2) => {
    if (position.x < (paddle1.position.x) &&
        position.y + size > paddle1.position.y &&
        position.y < (paddle1.position.y + paddle1.height)) {
        console.log('Collision with left paddle');
        paddle1.incrementScore(scoreIncrementer);
        position.x = paddle1.position.x; // Adjust position to avoid sticking
        velocity.x = -velocity.x;
        
    }

    if (position.x > paddle2.position.x &&
        position.y + size > paddle2.position.y &&
        position.y < (paddle2.position.y + paddle2.height)) {
        console.log('Collision with right paddle');
        paddle2.incrementScore(scoreIncrementer);
        position.x = paddle2.position.x; // Adjust position to avoid sticking
        velocity.x = -velocity.x;
        
    }
}

const updateDebugInfo = () => {
    const debugElement = document.getElementById('debug');
    debugElement.innerText = `Ball Position: (${position.x}, ${position.y})`;
}

decrementScoreForMissedPaddle = (paddle1, paddle2) => {
    if (position.x < 0) {
        // Ball missed the left paddle
        paddle1.decrementScore(scoreIncrementer);
        paddle1.resetPosition();

        position.x = 150; // reset ball position to center
        position.y = 75;  // reset ball position to center
    }

    if (position.x >= 300) {
        // Ball missed the right paddle
        paddle2.decrementScore(scoreIncrementer);
        paddle2.resetPosition();

        position.x = 150; // reset ball position to center
        position.y = 75;  // reset ball position to center
    }
}


const ball = {
    position,
    velocity,
    size,
    updateBall: function (leftPaddle, rightPaddle) {
        position.x += velocity.x;
        position.y += velocity.y;

        handleCollisionWithTopAndBottom();
        handleCollisionWithPaddles(leftPaddle, rightPaddle);
        decrementScoreForMissedPaddle(leftPaddle, rightPaddle);

        updateDebugInfo();
    },
    render: function (ctx) {
        ctx.fillStyle = 'white';

        // draw the ball
        ctx.beginPath();
        ctx.arc(position.x + size / 2, position.y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.closePath();
    }
}

export { ball };