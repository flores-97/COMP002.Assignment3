// 1. Write a function min that takes two numbers and returns the smallest one of the pair.
// Examples:
// console.log(min(0, 10)); // will output 0.
// console.log(min(0, -10)); // will output -10
    
function min(a, b){//a and b are my variables 
    if (a < b){//if a is less than b then a must be the "min"
        return a;
    } else {//if a is greater than b
        return b;//b is returned as the "min"
    }
}
console.log(min(2, 5));
console.log(min(100, 10));

// 2. Write a function that takes the radius of a circle and outputs it’s approximate circumference (the formula for circumference is 2 *pi * radius, you may use 3.14 for pi).
// Example Output:
// console.log(calculateCircumference(5)); // will output 31.4

function calculateCircumference(radius) {
  const pi = 3.14; // defines pi as 3.14
  const circumference = 2 * pi * radius;//formula for circumference 
  return circumference;
}

console.log(calculateCircumference(5));
console.log(calculateCircumference(15));

// 3. Write a function searchString that takes a character and then returns how many times it appears in another string argument.
// Example Output:
// console.log(searchString(“s”, “mississippi”)); // will output 4
// console.log(searchString(“q”, “mississippi”)); // will output 0

let input= "mississippi"

function searchString(letterSearch, input){
    let count = 0;
    for (let i = 0; i < input.length; i++) {
        if (input[i] === letterSearch){
        count++;
        }
    }return count; //previous issue had this line before the curly bracket cause the counter to remain at 0. the for loop would not end because its return counter was within the loop
}
console.log(searchString("s", "mississippi"));
console.log(searchString("p", "mississippi"));
console.log(searchString("v", "mississippi"));