
const position = { x: 10, y: 0 };
const velocity = { x: 1, y: 1.1 };
const size = 10;
const scoreIncrementer = 10;

const resetPaddle = () => {
    position.x = 10;
    position.y = 0;
}

const handleCollisionWithTopAndBottom = () => {
    if (position.y <= 0 || (position.y + size) >= 150) {
        velocity.y = velocity.y * -1;
    }
}

const handleCollisionWithPaddles = (paddle1, paddle2) => {
    // TODO: Implement paddle collision logic

    if (position.x <= (paddle1.position().x + paddle1.width()) &&
        position.y + size >= paddle1.position().y &&
        position.y <= (paddle1.position().y + paddle1.height())) {
        console.log('Collision with left paddle');
        velocity.x = -velocity.x;
        paddle1.incrementScore(scoreIncrementer);
    }

    // if(position.x + size >= paddle2.position().x &&
    //    position.y + size >= paddle2.position().y &&
    //    position.y <= (paddle2.position().y + paddle2.height())) {
    //     console.log('Collision with right paddle');
    //     velocity.x = -velocity.x;
    //     rightSideScore += scoreIncrementer;
    // }
}

const updateDebugInfo = () => {
    const debugElement = document.getElementById('debug');
    debugElement.innerText = `Ball Position: (${position.x}, ${position.y})`;
}

decrementScoreForMissedPaddle = (paddle) => {
    if (position.x < 0) {
        // Ball missed the left paddle
        paddle.decrementScore(scoreIncrementer);
        // Reset ball position
        position.x = 10;
        position.y = 0;

        resetPaddle();
    }
}


const ball = {
    position,
    velocity,
    size,
    updateBall: function (leftPaddle) {
        position.x += velocity.x;
        position.y += velocity.y;

        handleCollisionWithTopAndBottom();
        handleCollisionWithPaddles(leftPaddle);
        decrementScoreForMissedPaddle(leftPaddle);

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