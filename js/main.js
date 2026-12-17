
// =====================================================
// ESHIBINGA K SECONDARY SCHOOL
// JAVASCRIPT PRACTICALS - WEEKS 7, 8 AND 9
// =====================================================


// ====================================
// WEEK 7: JAVASCRIPT FUNDAMENTALS
// ====================================

// My first JavaScript program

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


// ====================================
// WEEK 7: DOM MANIPULATION
// ====================================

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
        message.textContent =
            "Welcome to Eshibinga K Secondary School! Spring to Excellence!";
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



// Week 10 registration validation is implemented below.


// ====================================
// WEEK 8: FUNCTIONS
// ====================================

function calculateTotalMarks(mark1, mark2) {
    return mark1 + mark2;
}

function calculateAverage(total, subjects) {
    return total / subjects;
}

let totalMarks = calculateTotalMarks(70, 80);
let averageMarks = calculateAverage(totalMarks, 2);

console.log("Total Marks: " + totalMarks);
console.log("Average Marks: " + averageMarks);


// ====================================
// WEEK 8: ARRAYS
// ====================================

let week8Students = ["Michael", "Brian", "Sandra", "Edwin"];

console.log("Student List:");

week8Students.forEach(function(student) {
    console.log(student);
});

console.log("Total Students: " + week8Students.length);


// ====================================
// WEEK 8: ARRAY OF OBJECTS
// ====================================

let week8StudentRecords = [
    {
        name: "Michael",
        admission: "001",
        marks: 80
    },
    {
        name: "Brian",
        admission: "002",
        marks: 75
    },
    {
        name: "Sandra",
        admission: "003",
        marks: 90
    }
];

week8StudentRecords.forEach(function(student) {
    console.log("Name: " + student.name);
    console.log("Admission: " + student.admission);
    console.log("Marks: " + student.marks);
});


// ====================================
// WEEK 8: CLICK EVENT
// ====================================

let week8WelcomeButton =
    document.getElementById("week8-welcome-button");

let week8WelcomeMessage =
    document.getElementById("week8-welcome-message");

if (week8WelcomeButton && week8WelcomeMessage) {
    week8WelcomeButton.addEventListener("click", function() {
        week8WelcomeMessage.textContent =
            "Welcome to Eshibinga K Secondary School! Spring to Excellence!";
    });
}


// ====================================
// WEEK 8: LIVE CHARACTER COUNTER
// ====================================

let week8MessageInput =
    document.getElementById("week8-message-input");

let week8CharacterCount =
    document.getElementById("week8-character-count");

if (week8MessageInput && week8CharacterCount) {
    week8MessageInput.addEventListener("input", function() {
        week8CharacterCount.textContent =
            week8MessageInput.value.length;
    });
}


// ====================================
// WEEK 8: FORM SUBMIT EVENT
// ====================================

let week8FeedbackForm =
    document.getElementById("week8-feedback-form");

let week8StudentName =
    document.getElementById("week8-student-name");

let week8FormMessage =
    document.getElementById("week8-form-message");

if (week8FeedbackForm && week8StudentName && week8FormMessage) {
    week8FeedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        week8FormMessage.textContent =
            "Thank you, " + week8StudentName.value +
            "! Your feedback has been submitted successfully.";

        week8FeedbackForm.reset();
    });
}


// ====================================
// WEEK 9: DOM MANIPULATION
// ====================================

// Selecting elements using querySelector()

const week9Heading = document.querySelector("#school-heading");

if (week9Heading) {
    console.log("Week 9 DOM Selection Working!");
    console.log(week9Heading.textContent);
}


// ====================================
// WEEK 9: DYNAMIC NAVIGATION MENU
// ====================================

const week9MenuButton =
    document.querySelector("#week9-menu-button");

const week9Menu =
    document.querySelector("#week9-menu");

if (week9MenuButton && week9Menu) {

    // Start with the menu closed on mobile
    week9MenuButton.setAttribute("aria-expanded", "false");

    week9MenuButton.addEventListener("click", function() {

        // Add or remove the open class
        const isMenuOpen = week9Menu.classList.toggle("open");

        // Update accessibility state
        week9MenuButton.setAttribute(
            "aria-expanded",
            String(isMenuOpen)
        );

        console.log("Menu open:", isMenuOpen);
    });


    // Close the menu after selecting a navigation link on mobile
    const week9MenuLinks = week9Menu.querySelectorAll("a");

    week9MenuLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            if (window.innerWidth <= 767) {
                week9Menu.classList.remove("open");

                week9MenuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        });

    });

}

console.log("Week 7, Week 8 and Week 9 JavaScript loaded successfully!");

// ====================================
// WEEK 9: ADD AND REMOVE TASKS
// ====================================

const taskInput = document.querySelector("#week9-task-input");
const addTaskButton = document.querySelector("#week9-add-task-button");
const taskList = document.querySelector("#week9-task-list");

if (taskInput && addTaskButton && taskList) {

    addTaskButton.addEventListener("click", function() {

        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        // Create a new list item
        const listItem = document.createElement("li");

        // Add task text
        const taskName = document.createElement("span");
        taskName.textContent = taskText;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        // Remove task when button is clicked
        removeButton.addEventListener("click", function() {
            listItem.remove();
        });

        // Add elements to the list item
        listItem.appendChild(taskName);
        listItem.appendChild(removeButton);

        // Add list item to the page
        taskList.appendChild(listItem);

        // Clear input
        taskInput.value = "";
    });

}

// ====================================
// WEEK 9: LIVE MESSAGE UPDATES
// ====================================

const liveMessageInput = document.querySelector(
    "#week9-live-message-input"
);

const liveMessageOutput = document.querySelector(
    "#week9-live-message-output"
);

if (liveMessageInput && liveMessageOutput) {

    liveMessageInput.addEventListener("input", function() {

        const message = liveMessageInput.value;

        if (message.trim() === "") {
            liveMessageOutput.textContent =
                "Your message will appear here.";
        } else {
            liveMessageOutput.textContent = message;
        }

    });

}


// ==========================================
// WEEK 10: STUDENT REGISTRATION VALIDATION
// ==========================================

const registrationForm = document.querySelector("#registration-form");

if (registrationForm) {

    const fullname = document.querySelector("#fullname");
    const admission = document.querySelector("#admission");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const dob = document.querySelector("#dob");
    const classSelect = document.querySelector("#class");
    const agreement = document.querySelector("#agreement");
    const registrationMessage = document.querySelector("#registration-message");

    // Display an error message
    function showError(input, message) {
        input.classList.add("invalid");

        const errorElement = input.nextElementSibling;

        if (errorElement && errorElement.classList.contains("error")) {
            errorElement.textContent = message;
        }
    }

    // Clear an error message
    function clearError(input) {
        input.classList.remove("invalid");

        const errorElement = input.nextElementSibling;

        if (errorElement && errorElement.classList.contains("error")) {
            errorElement.textContent = "";
        }
    }

    // Validate registration form
    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let isValid = true;

        const inputs = [
            fullname, admission, email,
            phone, dob, classSelect
        ];

        inputs.forEach(function(input) {
            clearError(input);
        });

        document.querySelector("#gender-error").textContent = "";
        document.querySelector("#agreement-error").textContent = "";
        registrationMessage.textContent = "";

        // Full name validation
        if (fullname.value.trim().length < 3) {
            showError(fullname, "Enter a full name with at least 3 characters.");
            isValid = false;
        }

        // Admission number validation
        if (admission.value.trim() === "") {
            showError(admission, "Admission number is required.");
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(email, "Enter a valid email address.");
            isValid = false;
        }

        // Phone validation
        const phonePattern = /^07\d{8}$/;

        if (!phonePattern.test(phone.value.trim())) {
            showError(phone, "Enter a valid Kenyan phone number e.g. 0712345678.");
            isValid = false;
        }

        // Date of birth validation
        if (dob.value === "") {
            showError(dob, "Date of birth is required.");
            isValid = false;
        } else if (new Date(dob.value) >= new Date()) {
            showError(dob, "Date of birth must be in the past.");
            isValid = false;
        }

        // Gender validation
        const selectedGender = document.querySelector('input[name="gender"]:checked');

        if (!selectedGender) {
            document.querySelector("#gender-error").textContent =
                "Please select your gender.";
            isValid = false;
        }

        // Class validation
        if (classSelect.value === "") {
            showError(classSelect, "Please select a class.");
            isValid = false;
        }

        // Agreement validation
        if (!agreement.checked) {
            document.querySelector("#agreement-error").textContent =
                "You must confirm the information provided.";
            isValid = false;
        }

        // Final result
        if (isValid) {
            registrationMessage.textContent =
                "Registration successful! Form validation passed.";

            registrationMessage.style.color = "green";

            registrationForm.reset();
        } else {
            registrationMessage.textContent =
                "Please correct the errors before submitting.";

            registrationMessage.style.color = "red";
        }

    });

   
// Clear errors while correcting fields

const fields = [
    fullname,
    admission,
    email,
    phone,
    dob,
    classSelect
];

fields.forEach(function(input) {

    input.addEventListener("input", function() {
        clearError(input);
    });

    input.addEventListener("change", function() {
        clearError(input);
    });

});

// Clear gender error when a gender is selected
const genderInputs = document.querySelectorAll('input[name="gender"]');

genderInputs.forEach(function(input) {
    input.addEventListener("change", function() {
        document.querySelector("#gender-error").textContent = "";
    });
});

// Clear agreement error when checked
agreement.addEventListener("change", function() {
    if (agreement.checked) {
        document.querySelector("#agreement-error").textContent = "";
    }
});

}


// ==========================================
// WEEK 10: LOCAL STORAGE - THEME PREFERENCE
// ==========================================

const themeSelector = document.querySelector("#theme-selector");

// Apply selected theme
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}

// Load saved theme when page opens
if (themeSelector) {

    const savedTheme = localStorage.getItem("schoolTheme");

    if (savedTheme) {
        themeSelector.value = savedTheme;
        applyTheme(savedTheme);
    }

    // Save theme when user changes selection
    themeSelector.addEventListener("change", function() {

        const selectedTheme = themeSelector.value;

        localStorage.setItem("schoolTheme", selectedTheme);

        applyTheme(selectedTheme);

    });

}


// ==========================================
// WEEK 10: COOKIES - LANGUAGE PREFERENCE
// ==========================================

// Save a cookie
function setCookie(name, value, days) {

    const maxAge = days * 24 * 60 * 60;

    document.cookie =
        name + "=" + encodeURIComponent(value) +
        "; max-age=" + maxAge +
        "; path=/; SameSite=Lax";

}

// Read a cookie
function getCookie(name) {

    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {

        const [cookieName, cookieValue] = cookie.trim().split("=");

        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }

    }

    return null;

}

// Save language preference
setCookie("schoolLanguage", "en", 30);

console.log(getCookie("schoolLanguage"));
