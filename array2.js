// ---------------------------------------------
// Practice: Creating Arrays 2
// ---------------------------------------------

// ----------------------
// Task 1: Initialize the Array using .fill()
// ----------------------

// 1. Create an array with a size of seven
// 2. Fill all slots with the string "Hello"
// 3. Log the array to confirm all seven elements are "Hello"

let greetings = Array(7);
greetings.fill("Hello");
console.log("Task 1:", greetings);



// ----------------------
// Task 2: Update Part of the Array using .fill()
// ----------------------

// Fill only part of the array with a new value
// This example replaces indexes 2, 3, and 4 with "Hi"
greetings.fill("Hi", 2, 6);
console.log("Task 2:", greetings); // Log the updated array



// ----------------------
// Task 3: Populate a New Array Using a for Loop
// ----------------------

// 1. Create a new array with a size of five
let numbers = Array(5);
for (let i = 0; i < numbers.length; i++) {  
  numbers[i] = i * 10;
} // 2. Use a for loop to assign each slot index * 10
console.log("Task 3:", numbers); // 3. Log the results to confirm: 0, 10, 20, 30, 40
