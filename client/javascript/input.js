//keys and run tiem of the game
//this nees to be moved atleast the parts inside the functions since they are some of the agem logic 
// document.addEventListener("keydown", (e) => {
//   if (e.key === "ArrowLeft") current.x--;
//   if (!current.IsValidMove() && !current.pieceLanded()) current.x++; // undo

//   if (e.key === "ArrowRight") current.x++;
//   if (!current.IsValidMove()) current.x--; // undo

//   if (e.key === "ArrowDown") {
//     current.y++;
//     if (!current.IsValidMove()) {
//       current.y--; // undo the move
//       lockShape(); // copy to board
//       current = getRandomShape(); // new falling piece
//     }
//     clearFullRows();
//     draw();
//   }
//   if (!current.IsValidMove()) current.y--; // undo

//   if (e.key === "ArrowUp") {
//     current.rotate();
//   }
//   if (!current.IsValidMove()) current.y--; // undo
//   draw();
//   printBoard(board);
// });

export function setupInput(socket){
    document.addEventListener("keydown", (e) => {
        if(['w','a','s','d',' '].includes(e.key)){
            socket.send(JSON.stringify({
                type:'input',
                key : e.key
            }));
        }
    });
}