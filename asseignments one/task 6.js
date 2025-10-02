// task 6
// desc: Print numbers from 1 → 100.
//  Replace:
//  Numbers divisible by 3 with 
// "Fizz" .
//  Numbers divisible by 5 with 
// "Buzz" .
//  Numbers divisible by both 3 and 5 with 
// "FizzBuzz" 

for (let i =1 ;i<=100 ;i++){
    if(i%3===0 ){
        console.log(i+ " "+"Fizz")
    }
    if(i%5===0){
        console.log(i+" "+"Buzz")
    }
    if(i%3===0 && i%5===0){
        console.log(i+" "+"FizzBuzz")
    }
}