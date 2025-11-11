class Shape{
    constructor(name, matrix, color){
        this.name = name;
        this.matrix = matrix
        this.color = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
        // this.rotation = rotation;
        //spawning place
        this.x=3;
        this.y=0;
    }

    getBlocks() {
        const blocks = [];
        for (let row = 0; row < this.matrix.length; row++) {
          for (let col = 0; col < this.matrix[row].length; col++) {
            if (this.matrix[row][col]) {
              blocks.push({ x: this.x + col, y: this.y + row });
            }
          }
        }
        return blocks;
    }

    rotate(){
        const originalMatrix = this.matrix;
        const rotatedMatrix = rotateMatrix(this.matrix.map(row => [...row]));

        this.matrix = rotatedMatrix;

        if (!this.IsValidMove()) {
            this.matrix = originalMatrix;
        }
    }

    rotateMatrix(matrix){
        const N = matrix.length;
        const result = Array.from({ length: N }, () => Array(N).fill(0));

        for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            result[j][N - 1 - i] = matrix[i][j];
        }
        }

        return result;
    }
}

// function draw(shape){
// window.Shape = Shape;
export const shapes = {};
shapes["O"] = new Shape("O",[[0,0,0],[1,1,0],[1,1,0]],[255,255,51])
shapes["I"] = new Shape("I",[[0,1,0],[0,1,0],[0,1,0]],[0,255,255])
shapes["S"] = new Shape("S",[[0,0,0],[0,1,1],[1,1,0]],[255,0,0])
shapes["Z"] = new Shape("Z",[[0,0,0],[1,1,0],[0,1,1]],[0,255,0])
shapes["L"] = new Shape("L",[[0,1,0],[0,1,0],[0,1,1]],[255,153,51])
shapes["J"] = new Shape("J",[[0,1,0],[0,1,0],[1,1,0]],[255,153,255])
shapes["T"] = new Shape("T",[[0,0,0],[1,1,1],[0,1,0]],[153,51,255])

export default Shape
