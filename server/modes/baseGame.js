import Shape from "../utils/shape";

class BaseGame {
    constructor(gameid) {
        this.cols = 10;
        this.rows = 20;
        // holds the board of the piences that are placed
        this.board = Array.from({ length: rows }, () => Array(cols).fill(null));
        this.blockSize = 35;
        this.score;
        
    }

    lockShape() {
        let gameover = board[0].some((cell) => cell !== null);

        for (let { x, y } of current.getBlocks()) {
            if (y < 0) {
                gameover = true;
                continue;
            }
            board[y][x] = current.color; // copy the piece to the board
        }

        if (gameover) {
            alert("gameover");
        }
    }

    getRandomShape() {
        const keys = Object.keys(shapes);
        const key = keys[Math.floor(Math.random() * keys.length)];
        const shape = shapes[key];
        return new Shape(
            shape.name,
            shape.matrix.map((row) => [...row]),
            shape.color.match(/\d+/g).map(Number) // parse RGB
        );
    }

        IsValidMove(){
      const blocks = this.getBlocks();
      for (let block of blocks) {
          const x = block.x;
          const y = block.y;
          //bounding check 
          if(x >= cols || x < 0)return false
          if(y >= rows)return false
          //check if we collide with a placed blocks
          if (y >= 0 && board[y][x]) return false;
      }
      return true;

    }

    pieceLanded(){
        const blocks = current.getBlocks();
        for (let block of blocks) {
            const x = block.x;
            const y = block.y;
            if(y === rows-1 || board[y][x]){
            board[y][x] = current.color;
            return true;
            }
        }
        return false;
    }

    clearFullRows() {
        for (let y = 19; y >= 0; y--) {
            if (board[y].every((cell) => cell !== null)) {
                board.splice(y, 1);
                board.unshift(Array(10).fill(null));
                y++;
                score += 100;
                document.getElementById("score").textContent = "Score: " + score;
            }
        }
    }     

}

