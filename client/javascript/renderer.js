const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const blockSize = 35;

canvas.width = 10 * blockSize;
canvas.height = 20 * blockSize;


// draw();
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // draw the blocks stored in the board
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (board[y][x]) {
                ctx.fillStyle = board[y][x]; // a saved color
                ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
            }
        }
    }
    // Draw current shape
    ctx.fillStyle = current.color;
    const blocks = current.getBlocks();
    for (let block of blocks) {
        const x = block.x;
        const y = block.y;
        ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
    }
}

function  printBoard(board) {
    board.forEach((row) => {
        const rowStr = row.map((cell) => (cell ? "#" : ".")).join(" ");
        console.log(rowStr);
    });
}

