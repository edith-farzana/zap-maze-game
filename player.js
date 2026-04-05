// player.js
import { drawBoy, drawGirl, drawAlien } from './assets.js';

export class Player {
    constructor(x, y, size, charType) {
        this.x = x;
        this.y = y;
        this.size = size; // Render size
        this.charType = charType;
        
        // Physics / Movement
        this.vx = 0;
        this.vy = 0;
        this.speed = 3;
        // Make collision radius almost perfectly match the visual size so it can't overlap walls
        this.radius = size / 2.2; 
        
        // Animation
        this.isMoving = false;
        this.animToggle = false;
        this.animTimer = 0;
        
        // Inputs
        this.keys = {
            w: false, a: false, s: false, d: false,
            ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false
        };

        this.setupInputs();
    }

    setupInputs() {
        window.addEventListener('keydown', (e) => {
            if (this.keys.hasOwnProperty(e.key)) this.keys[e.key] = true;
        });
        window.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.key)) this.keys[e.key] = false;
        });
    }

    update(maze) {
        this.vx = 0;
        this.vy = 0;

        if (this.keys.w || this.keys.ArrowUp) this.vy = -this.speed;
        if (this.keys.s || this.keys.ArrowDown) this.vy = this.speed;
        if (this.keys.a || this.keys.ArrowLeft) this.vx = -this.speed;
        if (this.keys.d || this.keys.ArrowRight) this.vx = this.speed;

        // Normalize diag speed
        if (this.vx !== 0 && this.vy !== 0) {
            this.vx *= 0.707;
            this.vy *= 0.707;
        }

        this.isMoving = (this.vx !== 0 || this.vy !== 0);

        if (this.isMoving) {
            this.animTimer++;
            if (this.animTimer > 10) {
                this.animToggle = !this.animToggle;
                this.animTimer = 0;
            }
        } else {
            this.animToggle = false;
        }

        this.handleCollisions(maze);
    }

    handleCollisions(maze) {
        // Very basic continuous collision against grid walls
        const nextX = this.x + this.vx;
        const nextY = this.y + this.vy;
        
        const cellX = Math.floor(this.x / maze.cellSize);
        const cellY = Math.floor(this.y / maze.cellSize);
        const cell = maze.getCell(cellX, cellY);
        
        if (!cell) return;

        // Cell bounds
        const cx = cell.x * maze.cellSize;
        const cy = cell.y * maze.cellSize;
        const cw = maze.cellSize;
        const wallThickness = 6; // Accounts for new 3D stroke thickness in maze.js

        let canMoveX = true;
        let canMoveY = true;

        // Checking X movement against walls + thickness
        if (this.vx < 0 && cell.walls[3] && nextX - this.radius < cx + wallThickness/2) canMoveX = false;
        if (this.vx > 0 && cell.walls[1] && nextX + this.radius > cx + cw - wallThickness/2) canMoveX = false;

        // Checking Y movement against walls + thickness
        if (this.vy < 0 && cell.walls[0] && nextY - this.radius < cy + wallThickness/2) canMoveY = false;
        if (this.vy > 0 && cell.walls[2] && nextY + this.radius > cy + cw - wallThickness/2) canMoveY = false;

        if (canMoveX) this.x = nextX;
        if (canMoveY) this.y = nextY;
    }

    draw(ctx) {
        ctx.save();
        // Translate to player center to draw
        ctx.translate(this.x - this.size / 2, this.y - this.size / 2);
        
        if (this.charType === 'boy') {
            drawBoy(ctx, this.size, this.isMoving, this.animToggle);
        } else if (this.charType === 'girl') {
            drawGirl(ctx, this.size, this.isMoving, this.animToggle);
        } else {
            drawAlien(ctx, this.size, this.isMoving, this.animToggle);
        }

        ctx.restore();
    }
}
