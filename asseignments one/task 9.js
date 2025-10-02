//task 9
// desc: Ask the user to enter their age.
//  Print:
//  "Child" if age < 13.
//  "Teenager" if 13 ≤ age ≤ 19.
//  "Adult" if age ≥ 20

let age =Number(prompt("Enter your age:"));
if(age <13){
    console.log("child")
}
if(age>= 13 && age <= 19){
    console.log("Teenager")
}
else if(age >=20){
    console.log("Adult")
}