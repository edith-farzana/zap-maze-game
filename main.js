// main.js
import { initPreviews, drawHeart } from './assets.js';
import { Maze } from './maze.js';
import { Player } from './player.js';

const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const startBtn = document.getElementById('start-btn');
const characterCards = document.querySelectorAll('.character-card');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const timerDisplay = document.getElementById('timer-display');
const hearts = [
    document.getElementById('heart-1'),
    document.getElementById('heart-2'),
    document.getElementById('heart-3')
];

const endOverlay = document.getElementById('end-overlay');
const endTitle = document.getElementById('end-title');
const endMessage = document.getElementById('end-message');
const restartBtn = document.getElementById('restart-btn');

let selectedChar = 'boy';
let gameLoopId;
let maze, player;
let lives = 3;
let timeRemaining = 30; // seconds
let lastTick = performance.now();
let state = 'MENU'; // MENU, PLAYING, GAMEOVER

// Setup UI
initPreviews();

characterCards.forEach(card => {
    card.addEventListener('click', () => {
        characterCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedChar = card.dataset.char;
    });
});

const resizeCanvas = () => {
    const parent = canvas.parentElement;
    const size = Math.min(parent.clientWidth, parent.clientHeight) * 0.9;
    canvas.width = size;
    canvas.height = size;
};
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const resetLevel = () => {
    // Generate new maze (Bigger!)
    const cols = 24;
    const rows = 24;
    const cellSize = canvas.width / cols;
    maze = new Maze(cols, rows, cellSize);
    maze.init();

    // Reset Player (Made Character Much Larger in Corridors)
    const pSize = cellSize * 0.85; 
    player = new Player(cellSize / 2, cellSize / 2, pSize, selectedChar);
    
    // Reset Timer
    timeRemaining = 30;
    timerDisplay.classList.remove('warning', 'danger');
    updateHUD();
};

const startGame = () => {
    state = 'PLAYING';
    lives = 3;
    hearts.forEach(h => h.classList.remove('lost', 'hidden'));
    endOverlay.classList.add('hidden');
    startScreen.classList.add('hidden');
    gameContainer.classList.remove('hidden');

    resetLevel();

    lastTick = performance.now();
    cancelAnimationFrame(gameLoopId);
    loop(performance.now());
};

const updateTimer = (now) => {
    if (now - lastTick > 1000) {
        timeRemaining--;
        lastTick = now;
        updateHUD();

        if (timeRemaining <= 0) {
            loseLife("Time is up!");
        }
    }
};

const updateHUD = () => {
    timerDisplay.innerText = `0:${timeRemaining.toString().padStart(2, '0')}`;
    
    if (timeRemaining <= 10) {
        timerDisplay.classList.add('danger');
        timerDisplay.classList.remove('warning');
    } else if (timeRemaining <= 30) {
        timerDisplay.classList.add('warning');
        timerDisplay.classList.remove('danger');
    }

    for (let i = 0; i < 3; i++) {
        const ctx = hearts[i].getContext('2d');
        ctx.clearRect(0, 0, hearts[i].width, hearts[i].height);
        
        if (i < lives) {
            hearts[i].classList.remove('lost');
            drawHeart(ctx, 48, false); // Full heart
        } else {
            hearts[i].classList.add('lost');
            drawHeart(ctx, 48, true); // Empty outline heart
        }
    }
};

const loseLife = (msg) => {
    lives--;
    updateHUD();
    if (lives > 0) {
        // Next chance
        resetLevel();
    } else {
        // Game Over
        state = 'GAMEOVER';
        endTitle.innerText = "Game Over";
        endTitle.style.color = "#ff4757";
        endMessage.innerText = msg + " You have 0 lives left.";
        endOverlay.classList.remove('hidden');
    }
};

const checkWinCondition = () => {
    const cellX = Math.floor(player.x / maze.cellSize);
    const cellY = Math.floor(player.y / maze.cellSize);
    const currentCell = maze.getCell(cellX, cellY);

    if (currentCell && currentCell.isEnd) {
        // Win the game!
        state = 'GAMEOVER';
        endTitle.innerText = "You Escaped!";
        endTitle.style.color = "#2ecc71";
        endMessage.innerText = `You completed the maze with ${timeRemaining}s and ${lives} lives left.`;
        endOverlay.classList.remove('hidden');
    }
};

const loop = (time) => {
    if (state !== 'PLAYING') return;

    // Update
    updateTimer(time);
    player.update(maze);
    checkWinCondition();

    // Draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    maze.draw(ctx);
    player.draw(ctx);

    gameLoopId = requestAnimationFrame(loop);
};

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', () => {
    startScreen.classList.remove('hidden');
    gameContainer.classList.add('hidden');
    endOverlay.classList.add('hidden');
});
