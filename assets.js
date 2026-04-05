// assets.js

const generatePixelSprite = (ctx, pattern, colors, size = 64) => {
    const gridWidth = pattern[0].length;
    const gridHeight = pattern.length;
    const pSize = size / gridWidth;
    for (let y = 0; y < gridHeight; y++) {
        for (let x = 0; x < gridWidth; x++) {
            const char = pattern[y][x];
            if (char !== '.' && char !== 'N') {
                ctx.fillStyle = colors[char];
                // Draw exact rectangle to prevent anti-aliasing gaps
                ctx.fillRect(Math.floor(x * pSize), Math.floor(y * pSize), Math.ceil(pSize), Math.ceil(pSize));
            }
        }
    }
};

const bOutline = '#2f3640';

// Match Image 1 - Pure CSS Heart style with outline and square shine
const heartFull = [
    "NNBBBNNNBBBNN",
    "NBWWWBBRRRBNN",
    "BWWWWWBMRRRMB",
    "BWWWRRRMRRRMB",
    "BWRRRRRMRRRMB",
    "BWRRRRRMRRRMB",
    "NBRRRRRMRRMBN",
    "NNBRRRRMMBNNN",
    "NNNBRRRMBNNNN",
    "NNNNBRMBNNNNN",
    "NNNNNBBNNNNNN"
];

const heartEmpty = [
    "NNBBBNNNBBBNN",
    "NBEEEDBEEEDBN",
    "BEEEEEEEEEEDB",
    "BEEEEEEEEEEED",
    "BEEEEEEEEEEED",
    "BEEEEEEEEEEED",
    "NBEEEEEEEEDBN",
    "NNBEEEEEEDBNN",
    "NNNBEEEEDBNNN",
    "NNNNBEEDBNNNN",
    "NNNNNBBNNNNNN"
];

const heartColors = {
    'B': bOutline,   // Black Outline
    'W': '#ffffff',  // White highlight
    'R': '#e84118',  // Red full
    'M': '#c23616',  // Dark Red shadow
    'E': 'transparent', // Empty inside
    'D': '#dcdde1'   // Tiny empty shadow
};

export const drawHeart = (ctx, size = 48, isLost = false) => {
    let p = isLost ? heartEmpty : heartFull;
    generatePixelSprite(ctx, p, heartColors, size);
};

// "Girl", "Boy", and "Alien" matching their exact cute references

const boyColors = {
    'B': '#1a1a1a', 
    'H': '#2b2b2b', // Hair
    'S': '#fad390', // Skin
    'R': '#f8a5c2', // Blush
    'P': '#4a69bd', // Shirt
    'D': '#1e3799', // Pants
    'L': '#4b4b4b'  // Shoes
};
const boyPattern = [
    "NNNNNBBBBBNNNN",
    "NNNNBHHHHBBNNN",
    "NNNBHHHHHHBBNN",
    "NNBHHHHHHHHBBN",
    "NNBBSSSSSSBBNN",
    "NNBSBBSBBSBBNN",
    "NNBSRBSBSRBBNN",
    "NNNBSSSSSSBNNN",
    "NNNNBBBBBBNNNN",
    "NNNBPPPPPPBNNN",
    "NNBPPBPPBPPBNN",
    "NNBPPBPPBPPBNN",
    "NNBBDDDDDDBBNN",
    "NNNBDDDDDDBNNN",
    "NNNBDDDDDDBNNN",
    "NNNNBBBBBBBBNN",
    "NNNBLLBBLLBNNN",
    "NNBBLLBBLLBBNN",
    "NNBBBBBBBBBBNN"
];

const girlColors = {
    'B': '#1a1a1a', 
    'H': '#8c4224', // Brown hair
    'S': '#fad390', 
    'R': '#f8a5c2', 
    'P': '#ff7979', // Pink shirt
    'D': '#eb4d4b', // Darker pink bottom
    'L': '#3d3d3d'  // Shoes
};
const girlPattern = [
    "NNNNNBBBBBNNNN",
    "NNNNBHHHHHBNNN",
    "NNNBHHHHHHHBNN",
    "NNBHHHHHHHHHBB",
    "NNBHBSSSSSSBHB",
    "NNBHSBBSBBSBHB",
    "NNBHSRBSBSRBHB",
    "NNBBHSSSSSSHHB",
    "NNBHHBBBBBHHHB",
    "NNBNBPPPPPPBNN",
    "NNBNPPBPPBPPBN",
    "NNNBPPBPPBPPBN",
    "NNNBDDDDDDDDBN",
    "NNNBDDDDDDDDBN",
    "NNNNBBBBBBBBNN",
    "NNNNBLLBBLLBNN",
    "NNNBBLLBBLLBNN",
    "NNNBBBBBBBBBBN"
];

const alienColors = {
    'B': '#1a1a1a', 
    'G': '#78e08f', // Green
    'W': '#ffffff', // White helmet
    'S': '#dfe4ea', // Silver suit
    'L': '#78e08f', // Green shoes 
    'R': '#f8a5c2'  // Blush
};
const alienPattern = [
    "NNNNBBBBBBBNNN",
    "NNNBWWWWWWWBNN",
    "NNBWGGGGGGGWBN",
    "NBWGGGGGGGGGWN",
    "BBWGGBBGBBGGWN",
    "GBWGGRBGBGRGWN",
    "BBWGGGGGGGGGWN",
    "NNBWGGGGGGGWBN",
    "NNNBWWWWWWWBNN",
    "NNNNNBBBBBNNNN",
    "NNNNBSSSSSSBNN",
    "NNNBSBSSSSBSBN",
    "NNBSSBSSSSBSSB",
    "NNBSSBSSSSBSSB",
    "NNNBSSSSSSSSBN",
    "NNNNBBBBBBBBNN",
    "NNNBLLBBLLBNNN",
    "NNBBLLBBLLBBNN",
    "NNBBBBBBBBBBNN" 
];

export const drawBoy = (ctx, size = 64, isMoving = false, toggle = false) => {
    let p = [...boyPattern];
    if (isMoving) p[16] = toggle ? "NNNNBBLLBNNNNN" : "NNNNNNBBLLBNNN";
    generatePixelSprite(ctx, p, boyColors, size);
};

export const drawGirl = (ctx, size = 64, isMoving = false, toggle = false) => {
    let p = [...girlPattern];
    if (isMoving) p[15] = toggle ? "NNNNBLLBNNNNNN" : "NNNNNNNBLLBNNN";
    generatePixelSprite(ctx, p, girlColors, size);
};

export const drawAlien = (ctx, size = 64, isMoving = false, toggle = false) => {
    let p = [...alienPattern];
    if (isMoving) p[16] = toggle ? "NNNNBBLLBNNNNN" : "NNNNNNBBLLBNNN";
    generatePixelSprite(ctx, p, alienColors, size);
};

// UI previews
export const initPreviews = () => {
    const cvsBoy = document.getElementById('boy-preview');
    if (cvsBoy) {
        const ctx = cvsBoy.getContext('2d');
        ctx.clearRect(0, 0, 64, 64);
        drawBoy(ctx, 64);
    }
    
    const cvsGirl = document.getElementById('girl-preview');
    if (cvsGirl) {
        const ctx = cvsGirl.getContext('2d');
        ctx.clearRect(0, 0, 64, 64);
        drawGirl(ctx, 64);
    }

    const cvsAlien = document.getElementById('alien-preview');
    if (cvsAlien) {
        const ctx = cvsAlien.getContext('2d');
        ctx.clearRect(0, 0, 64, 64);
        drawAlien(ctx, 64);
    }
    
    const h1 = document.getElementById('heart-1');
    if (h1) {
        const ctx = h1.getContext('2d');
        ctx.clearRect(0, 0, 48, 48);
        drawHeart(ctx, 48, false);
    }
    
    const h2 = document.getElementById('heart-2');
    if (h2) {
        const ctx = h2.getContext('2d');
        ctx.clearRect(0, 0, 48, 48);
        drawHeart(ctx, 48, false);
    }
    
    const h3 = document.getElementById('heart-3');
    if (h3) {
        const ctx = h3.getContext('2d');
        ctx.clearRect(0, 0, 48, 48);
        drawHeart(ctx, 48, false);
    }
};
