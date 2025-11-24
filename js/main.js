import { gameLoop } from './gameloop.js'

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const debugElement = document.getElementById('debug');


requestAnimationFrame(() =>gameLoop(ctx));