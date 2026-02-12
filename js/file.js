// Homework Lesson №31
// Conditional branching in JavaScript

// ----------------------
// Task 1: Simple condition
// ----------------------
let num1 = Number(prompt("Task 1: Enter a number"));
if (num1 > 10) {
    console.log("The number is greater than 10");
} else {
    console.log("The number is less than or equal to 10");
}


// ----------------------
// Task 2: Confirming an action
// ----------------------
let confirmDelete = confirm("Task 2: Do you want to delete the file?");
if (confirmDelete) {
    console.log("File deleted");
} else {
    console.log("Deletion cancelled");
}


// ----------------------
// Task 3: Multiple conditions with else if
// ----------------------
let age = Number(prompt("Task 3: Enter your age"));

if (age < 18) {
    console.log("You are still a teenager");
} else if (age >= 18 && age <= 30) {
    console.log("You are a young adult");
} else if (age > 30) {
    console.log("You are an adult");
} else {
    console.log("Invalid input");
}


// ----------------------
// Task 4: Ternary operator
// ----------------------
let num2 = Number(prompt("Task 4: Enter a number"));
console.log(num2 % 2 === 0 ? "Even number" : "Odd number");


// ----------------------
// Task 5: Switch-case (day of week)
// ----------------------
let day = Number(prompt("Task 5: Enter day of week (1-7)"));

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid input");
}


// ----------------------
// Task 6: Combine if-else and ternary
// ----------------------
let first = Number(prompt("Task 6: Enter first number"));
let second = Number(prompt("Task 6: Enter second number"));

if (first === second) {
    console.log("Numbers are equal");
} else {
    console.log(first > second ? "First number is greater" : "Second number is greater");
}


// ----------------------
// Additional Task: Season by month
// ----------------------
let month = Number(prompt("Additional Task: Enter month number (1-12)"));

switch (month) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;

    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;

    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;

    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;

    default:
        console.log("Invalid input");
}
