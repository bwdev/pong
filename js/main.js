import { gameLoop } from './gameloop.js'
import { ball } from './ball.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const debugElement = document.getElementById('debug');
debugElement.innerText = `Ball Position: (${ball.position.x}, ${ball.position.y})`;


requestAnimationFrame(() =>gameLoop(ctx));