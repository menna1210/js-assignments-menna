//task 8
//desc:Create a variable size .
//  The program should print a grid according to the value of 
// size (e.g., 4×4 or 10×10)

let size =10;
for (let row = 1; row <= size; row++) {
    let line = "";
    for (let col = 1; col <= size; col++) {
        if ((row + col) % 2 === 0) {
            line += " ";
        } else {
            line += "#";
        }
    }
    console.log(line);
}