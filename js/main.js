//  My first JavaScript program

console.log("Hello, Kibabii!");

console.log("Welcome to Eshibinga K Secondary School.");

console.log("Spring to Excellence!");

// JavaScript Variables

let studentName = "Michael";
const schoolName = "Eshibinga K Secondary School";

console.log(studentName);
console.log(schoolName);

// JavaScript Data Types

let studentAge = 20;
let isStudent = true;
let course = "Computer Science";

console.log(typeof studentAge);
console.log(typeof isStudent);
console.log(typeof course);

// JavaScript Arithmetic Operators

let firstNumber = 20;
let secondNumber = 10;

console.log(firstNumber + secondNumber);
console.log(firstNumber - secondNumber);
console.log(firstNumber * secondNumber);
console.log(firstNumber / secondNumber);
console.log(firstNumber % secondNumber);

// JavaScript Comparison Operators

let age = 20;

console.log(age > 18);
console.log(age < 18);
console.log(age == 20);
console.log(age != 20);
console.log(age >= 20);

// JavaScript Logical Operators

let hasAdmission = true;
let hasPaidFees = false;

console.log(hasAdmission && hasPaidFees);
console.log(hasAdmission || hasPaidFees);
console.log(!hasAdmission);

// JavaScript If and Else

let studentMarks = 75;

if (studentMarks >= 50) {
    console.log("Congratulations! You have passed.");
} else {
    console.log("Sorry! You have failed.");
}

// Student Grading System

let marks = 45;

if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 50) {
    console.log("Grade D");
} else {
    console.log("Grade E - Fail");
}

// JavaScript Switch Statement

let day = 2;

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

    default:
        console.log("Invalid day");
}

// JavaScript For Loop

for (let i = 1; i <= 5; i++) {
    console.log("Student number: " + i);
}

// JavaScript While Loop

let count = 1;

while (count <= 5) {
    console.log("Count: " + count);
    count++;
}

// JavaScript Functions

function welcomeStudent() {
    console.log("Welcome to Eshibinga K Secondary School!");
    console.log("Spring to Excellence!");
}

// Calling the function
welcomeStudent();

// Function with a Parameter

function greetStudent(name) {
    console.log("Hello, " + name + "!");
}

greetStudent("Michael");
greetStudent("Brian");
greetStudent("Sandra");

// Function with Return

function addNumbers(a, b) {
    return a + b;
}

let answer = addNumbers(20, 30);

console.log("The answer is: " + answer);

// DOM Manipulation

let heading = document.getElementById("school-heading");

if (heading) {
    heading.textContent = "Welcome to Our School Website!";
    heading.style.color = "green";
    heading.style.textAlign = "center";
}

// JavaScript Button Click Event

let button = document.getElementById("welcome-button");
let message = document.getElementById("welcome-message");

if (button && message) {
    button.addEventListener("click", function() {
        message.textContent = "Welcome to Eshibinga K Secondary School! Spring to Excellence!";
    });
}

// Show and Hide School Information

let toggleButton = document.getElementById("toggle-button");
let schoolInfo = document.getElementById("school-info");

if (toggleButton && schoolInfo) {
    toggleButton.addEventListener("click", function() {
        if (schoolInfo.style.display === "none") {
            schoolInfo.style.display = "block";
        } else {
            schoolInfo.style.display = "none";
        }
    });
}

// Student Registration Form Validation

let registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        alert("Registration form submitted successfully!");
    });
}