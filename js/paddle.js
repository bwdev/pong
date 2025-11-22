const paddleHeight = 30;
const velocity = 5;
const top = 0;
const bottom = 150 - paddleHeight;

class Paddle {
    constructor(x, y, width, height, color, moveUpKey, moveDownKey) {
        this.initialPosition = { x: x, y: y };
        this.position = { x: x, y: y };
        this.width = width;
        this.height = height;
        this.color = color;
        this.score = 0;
        this.moveUpKey = moveUpKey;
        this.moveDownKey = moveDownKey;
    }

    resetPosition() {
        this.position.x = this.initialPosition.x;
        this.position.y = this.initialPosition.y;
    }

    position() { return this.position; }

    incrementScore(amount) {
        this.score += amount;
    }

    decrementScore(amount) {
        this.score = this.score - amount < 0 ? 0 : this.score - amount;
        this.resetPosition();
    }

    moveUp() {
        this.position.y -= velocity; // move up
        if (this.position.y < top) this.position.y = top;
    }

    moveDown() {
        this.position.y += velocity; // move down
        if (this.position.y > bottom) this.position.y = bottom;
    }

    updatePaddle(keys) {
        if (keys[this.moveUpKey]) this.moveUp();
        if (keys[this.moveDownKey]) this.moveDown();
    }

    render(ctx) {
        ctx.fillStyle = this.color;

        // draw the paddle
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
}

export default Paddle;

