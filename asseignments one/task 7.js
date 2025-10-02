//task 7
//Print an 8×8 grid like a chessboard using # and spaces

for (let row = 1; row <= 8; row++) {
  let line = "";
  for (let col = 1; col <= 8; col++) {
    if ((row + col) % 2 === 0) {
      line += " "; 
    } else {
      line += "#"; 
    }
  }
  console.log(line);
}
