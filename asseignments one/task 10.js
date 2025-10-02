//task 10
// Ask the user to choose a shape:
//  Triangle
//  Square
//  Ask for the number of rows.
//  Print the chosen shape using 
// # .

let shape = prompt("Choose a shape: Triangle or Square").toLowerCase();
let rows = Number(prompt("Enter number of rows:"));

if (shape === "triangle") {
  for (let i = 1; i <= rows; i++) {
    console.log("#".repeat(i));
  }
} else if (shape === "square") {
  for (let i = 1; i <= rows; i++) {
    console.log("#".repeat(rows));
  }
} else {
  console.log("Invalid shape. Please choose Triangle or Square.");
}
