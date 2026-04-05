// maze.js

export class Maze {
    constructor(cols, rows, cellSize) {
        this.cols = cols;
        this.rows = rows;
        this.cellSize = cellSize;
        this.grid = [];
        this.stack = [];
        this.start = null;
        this.end = null;
    }

    init() {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                this.grid.push(new Cell(x, y));
            }
        }

        const initial = this.grid[0];
        initial.visited = true;
        this.stack.push(initial);

        while (this.stack.length > 0) {
            const current = this.stack[this.stack.length - 1];
            const next = current.checkNeighbors(this.grid, this.cols, this.rows);
            
            if (next) {
                next.visited = true;
                this.stack.push(next);
                this.removeWalls(current, next);
            } else {
                this.stack.pop();
            }
        }
        
        // Define Start and End logic
        this.grid[0].isStart = true;
        this.grid[this.grid.length - 1].isEnd = true;
    }

    draw(ctx) {
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';

        // Draw very dark brown/black textured look
        ctx.fillStyle = '#0f0904';
        ctx.fillRect(0, 0, this.cols * this.cellSize, this.rows * this.cellSize);

        for (let cell of this.grid) {
            const x = cell.x * this.cellSize;
            const y = cell.y * this.cellSize;
            const w = this.cellSize;
            // Floor is completely flat and dark like the reference
        }

        ctx.lineCap = "square";
        ctx.lineJoin = "miter";
        ctx.lineWidth = 6; // Drastically thinner to make room for big character

        // Draw multi-pass extrusion (Downward Extrusion for 2.5D)
        const drawPass = (color, yOffset) => {
            ctx.strokeStyle = color;
            ctx.beginPath();
            for (let cell of this.grid) {
                const x = cell.x * this.cellSize;
                const y = cell.y * this.cellSize;
                const w = this.cellSize;

                if (cell.walls[0]) { ctx.moveTo(x, y + yOffset); ctx.lineTo(x + w, y + yOffset); } // top
                if (cell.walls[1]) { ctx.moveTo(x + w, y + yOffset); ctx.lineTo(x + w, y + w + yOffset); } // right
                if (cell.walls[2]) { ctx.moveTo(x + w, y + w + yOffset); ctx.lineTo(x, y + w + yOffset); } // bottom
                if (cell.walls[3]) { ctx.moveTo(x, y + yOffset); ctx.lineTo(x, y + w + yOffset); } // left
            }
            ctx.stroke();
        };

        // Extrude down to create 3D isometric side faces with horizontal brick banding
        drawPass('#19110a', 14); // Deepest shadow anchor
        drawPass('#362516', 12); 
        drawPass('#b2936a', 10); // Lighter brick layer
        drawPass('#745b41', 8);  // Dark mortar/indent
        drawPass('#b2936a', 6);  // Lighter brick layer
        drawPass('#745b41', 4);  // Dark mortar/indent
        drawPass('#dec49c', 2);  // Edge highlight
        
        // Top Face (Brightest beige/tan solid)
        drawPass('#eed2a6', 0);

        // Highlight end Goal
        const end = this.grid[this.grid.length - 1];
        if (end) {
            const ex = end.x * this.cellSize;
            const ey = end.y * this.cellSize;
            const ew = this.cellSize;
            
            ctx.fillStyle = 'rgba(241, 196, 15, 0.5)';
            ctx.fillRect(ex + 8, ey + 8, ew - 16, ew - 16);
            // Simple pixel star
            ctx.fillStyle = '#f1c40f';
            ctx.fillRect(ex + ew/2 - 6, ey + ew/2 - 6, 12, 12);
        }
        
        // Reset shadow so it doesn't affect the player or other elements
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
    }
    
    getCell(x, y) {
        return this.grid[x + y * this.cols];
    }

    removeWalls(a, b) {
        const x = a.x - b.x;
        if (x === 1) { a.walls[3] = false; b.walls[1] = false; }
        else if (x === -1) { a.walls[1] = false; b.walls[3] = false; }

        const y = a.y - b.y;
        if (y === 1) { a.walls[0] = false; b.walls[2] = false; }
        else if (y === -1) { a.walls[2] = false; b.walls[0] = false; }
    }
}

class Cell {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.visited = false;
        this.walls = [true, true, true, true]; // top, right, bottom, left
        this.isStart = false;
        this.isEnd = false;
    }

    checkNeighbors(grid, cols, rows) {
        let neighbors = [];
        const index = (x, y) => {
            if (x < 0 || y < 0 || x > cols - 1 || y > rows - 1) return -1;
            return x + y * cols;
        }

        const top = grid[index(this.x, this.y - 1)];
        const right = grid[index(this.x + 1, this.y)];
        const bottom = grid[index(this.x, this.y + 1)];
        const left = grid[index(this.x - 1, this.y)];

        if (top && !top.visited) neighbors.push(top);
        if (right && !right.visited) neighbors.push(right);
        if (bottom && !bottom.visited) neighbors.push(bottom);
        if (left && !left.visited) neighbors.push(left);

        if (neighbors.length > 0) {
            let r = Math.floor(Math.random() * neighbors.length);
            return neighbors[r];
        } else {
            return undefined;
        }
    }
}
