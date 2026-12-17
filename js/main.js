
// =====================================================
// ESHIBINGA K SECONDARY SCHOOL
// JAVASCRIPT PRACTICALS - WEEKS 7, 8, 9, 10 AND 11
// =====================================================


// ====================================
// WEEK 7: JAVASCRIPT FUNDAMENTALS
// ====================================

console.log("Hello, Kibabii!");
console.log("Welcome to Eshibinga K Secondary School.");
console.log("Spring to Excellence!");

// Variables
let studentName = "Michael";
const schoolName = "Eshibinga K Secondary School";

console.log(studentName);
console.log(schoolName);

// Data Types
let studentAge = 20;
let isStudent = true;
let course = "Computer Science";

console.log(typeof studentAge);
console.log(typeof isStudent);
console.log(typeof course);

// Arithmetic Operators
let firstNumber = 20;
let secondNumber = 10;

console.log(firstNumber + secondNumber);
console.log(firstNumber - secondNumber);
console.log(firstNumber * secondNumber);
console.log(firstNumber / secondNumber);
console.log(firstNumber % secondNumber);

// Comparison Operators
let age = 20;

console.log(age > 18);
console.log(age < 18);
console.log(age == 20);
console.log(age != 20);
console.log(age >= 20);

// Logical Operators
let hasAdmission = true;
let hasPaidFees = false;

console.log(hasAdmission && hasPaidFees);
console.log(hasAdmission || hasPaidFees);
console.log(!hasAdmission);

// If and Else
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

// Switch Statement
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

// For Loop
for (let i = 1; i <= 5; i++) {
    console.log("Student number: " + i);
}

// While Loop
let count = 1;

while (count <= 5) {
    console.log("Count: " + count);
    count++;
}

// Functions
function welcomeStudent() {
    console.log("Welcome to Eshibinga K Secondary School!");
    console.log("Spring to Excellence!");
}

welcomeStudent();

function greetStudent(name) {
    console.log("Hello, " + name + "!");
}

greetStudent("Michael");
greetStudent("Brian");
greetStudent("Sandra");

function addNumbers(a, b) {
    return a + b;
}

let answer = addNumbers(20, 30);
console.log("The answer is: " + answer);


// ====================================
// WEEK 7: DOM MANIPULATION
// ====================================

const heading = document.getElementById("school-heading");

if (heading) {
    heading.textContent = "Welcome to Our School Website!";
    heading.style.color = "green";
    heading.style.textAlign = "center";
}

const button = document.getElementById("welcome-button");
const message = document.getElementById("welcome-message");

if (button && message) {
    button.addEventListener("click", function () {
        message.textContent =
            "Welcome to Eshibinga K Secondary School! Spring to Excellence!";
    });
}

// Show and Hide School Information
const toggleButton = document.getElementById("toggle-button");
const schoolInfo = document.getElementById("school-info");

if (toggleButton && schoolInfo) {
    toggleButton.addEventListener("click", function () {
        const isHidden = schoolInfo.style.display === "none";

        schoolInfo.style.display = isHidden ? "block" : "none";
        toggleButton.setAttribute("aria-expanded", String(isHidden));
    });

    toggleButton.setAttribute("aria-expanded", "true");
}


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

week8Students.forEach(function (student) {
    console.log(student);
});

console.log("Total Students: " + week8Students.length);


// ====================================
// WEEK 8: ARRAY OF OBJECTS
// ====================================

let week8StudentRecords = [
    { name: "Michael", admission: "001", marks: 80 },
    { name: "Brian", admission: "002", marks: 75 },
    { name: "Sandra", admission: "003", marks: 90 }
];

week8StudentRecords.forEach(function (student) {
    console.log("Name: " + student.name);
    console.log("Admission: " + student.admission);
    console.log("Marks: " + student.marks);
});


// ====================================
// WEEK 8: CLICK EVENT
// ====================================

const week8WelcomeButton =
    document.getElementById("week8-welcome-button");

const week8WelcomeMessage =
    document.getElementById("week8-welcome-message");

if (week8WelcomeButton && week8WelcomeMessage) {
    week8WelcomeButton.addEventListener("click", function () {
        week8WelcomeMessage.textContent =
            "Welcome to Eshibinga K Secondary School! Spring to Excellence!";
    });
}


// ====================================
// WEEK 8: LIVE CHARACTER COUNTER
// ====================================

const week8MessageInput =
    document.getElementById("week8-message-input");

const week8CharacterCount =
    document.getElementById("week8-character-count");

if (week8MessageInput && week8CharacterCount) {
    week8MessageInput.addEventListener("input", function () {
        week8CharacterCount.textContent =
            week8MessageInput.value.length;
    });
}


// ====================================
// WEEK 8: FORM SUBMIT EVENT
// ====================================

const week8FeedbackForm =
    document.getElementById("week8-feedback-form");

const week8StudentName =
    document.getElementById("week8-student-name");

const week8FormMessage =
    document.getElementById("week8-form-message");

if (week8FeedbackForm && week8StudentName && week8FormMessage) {

    week8FeedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = week8StudentName.value.trim();

        if (name.length < 2 || name.length > 60) {
            week8FormMessage.textContent =
                "Please enter a valid name between 2 and 60 characters.";
            week8FormMessage.setAttribute("role", "alert");
            week8StudentName.focus();
            return;
        }

        week8FormMessage.textContent =
            "Thank you, " + name +
            "! Your feedback has been submitted successfully.";

        week8FormMessage.setAttribute("role", "status");

        week8FeedbackForm.reset();
    });

}


// ====================================
// WEEK 9: DOM MANIPULATION
// ====================================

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

    function closeWeek9Menu() {
        week9Menu.classList.remove("open");
        week9MenuButton.setAttribute("aria-expanded", "false");
    }

    week9MenuButton.addEventListener("click", function () {
        const isMenuOpen = week9Menu.classList.toggle("open");

        week9MenuButton.setAttribute(
            "aria-expanded",
            String(isMenuOpen)
        );
    });

    const week9MenuLinks = week9Menu.querySelectorAll("a");

    week9MenuLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (window.innerWidth <= 767) {
                closeWeek9Menu();
            }
        });
    });

    // Close menu using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" &&
            week9Menu.classList.contains("open")) {

            closeWeek9Menu();
            week9MenuButton.focus();
        }
    });

}


// ====================================
// WEEK 9: ADD AND REMOVE TASKS
// ====================================

const taskInput = document.querySelector("#week9-task-input");
const addTaskButton = document.querySelector("#week9-add-task-button");
const taskList = document.querySelector("#week9-task-list");

if (taskInput && addTaskButton && taskList) {

    addTaskButton.addEventListener("click", function () {

        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            taskInput.focus();
            return;
        }

        if (taskText.length > 100) {
            alert("Task must not exceed 100 characters.");
            taskInput.focus();
            return;
        }

        // Create list item safely
        const listItem = document.createElement("li");

        const taskName = document.createElement("span");

        // SECURITY: Use textContent instead of innerHTML
        taskName.textContent = taskText;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function () {
            listItem.remove();
        });

        listItem.appendChild(taskName);
        listItem.appendChild(removeButton);

        taskList.appendChild(listItem);

        taskInput.value = "";
        taskInput.focus();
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

    liveMessageInput.addEventListener("input", function () {

        const message = liveMessageInput.value;

        // SECURITY: Display user input as text, not HTML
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

const registrationForm =
    document.querySelector("#registration-form");

if (registrationForm) {

    const fullname = document.querySelector("#fullname");
    const admission = document.querySelector("#admission");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const dob = document.querySelector("#dob");
    const classSelect = document.querySelector("#class");
    const agreement = document.querySelector("#agreement");

    const registrationMessage =
        document.querySelector("#registration-message");

    const genderError = document.querySelector("#gender-error");
    const agreementError = document.querySelector("#agreement-error");

    function showError(input, errorMessage) {
        input.classList.add("invalid");

        const errorElement = input.nextElementSibling;

        if (errorElement && errorElement.classList.contains("error")) {
            errorElement.textContent = errorMessage;
        }
    }

    function clearError(input) {
        input.classList.remove("invalid");

        const errorElement = input.nextElementSibling;

        if (errorElement && errorElement.classList.contains("error")) {
            errorElement.textContent = "";
        }
    }

    registrationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        const inputs = [
            fullname,
            admission,
            email,
            phone,
            dob,
            classSelect
        ];

        inputs.forEach(function (input) {
            clearError(input);
        });

        if (genderError) genderError.textContent = "";
        if (agreementError) agreementError.textContent = "";

        registrationMessage.textContent = "";

        // Full name
        if (fullname.value.trim().length < 3) {
            showError(fullname, "Enter at least 3 characters.");
            isValid = false;
        }

        // Admission number
        if (admission.value.trim() === "") {
            showError(admission, "Admission number is required.");
            isValid = false;
        }

        // Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(email, "Enter a valid email address.");
            isValid = false;
        }

        // Kenyan phone number
        const phonePattern = /^0[17][0-9]{8}$/;

        if (!phonePattern.test(phone.value.trim())) {
            showError(phone, "Enter a valid Kenyan phone number.");
            isValid = false;
        }

        // Date of birth
        if (dob.value === "") {
            showError(dob, "Date of birth is required.");
            isValid = false;

        } else if (new Date(dob.value) >= new Date()) {
            showError(dob, "Date of birth must be in the past.");
            isValid = false;
        }

        // Gender
        const selectedGender =
            document.querySelector('input[name="gender"]:checked');

        if (!selectedGender) {
            if (genderError) {
                genderError.textContent = "Please select your gender.";
            }

            isValid = false;
        }

        // Class
        if (classSelect.value === "") {
            showError(classSelect, "Please select a class.");
            isValid = false;
        }

        // Agreement
        if (!agreement.checked) {
            if (agreementError) {
                agreementError.textContent =
                    "You must confirm the information provided.";
            }

            isValid = false;
        }

        if (isValid) {

            registrationMessage.textContent =
                "Registration successful! Form validation passed.";

            registrationMessage.style.color = "green";

            registrationForm.reset();

        } else {

            registrationMessage.textContent =
                "Please correct the errors before submitting.";

            registrationMessage.style.color = "red";

            registrationMessage.setAttribute("role", "alert");
        }

    });

    const fields = [
        fullname,
        admission,
        email,
        phone,
        dob,
        classSelect
    ];

    fields.forEach(function (input) {

        input.addEventListener("input", function () {
            clearError(input);
        });

        input.addEventListener("change", function () {
            clearError(input);
        });

    });

    const genderInputs =
        document.querySelectorAll('input[name="gender"]');

    genderInputs.forEach(function (input) {
        input.addEventListener("change", function () {
            if (genderError) genderError.textContent = "";
        });
    });

    agreement.addEventListener("change", function () {
        if (agreement.checked && agreementError) {
            agreementError.textContent = "";
        }
    });

}


// ==========================================
// WEEK 10: LOCAL STORAGE - THEME PREFERENCE
// ==========================================

const themeSelector = document.querySelector("#theme-selector");

function applyTheme(theme) {

    if (theme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

}

if (themeSelector) {

    const savedTheme = localStorage.getItem("schoolTheme");

    if (savedTheme === "dark" || savedTheme === "light") {
        themeSelector.value = savedTheme;
        applyTheme(savedTheme);
    }

    themeSelector.addEventListener("change", function () {

        const selectedTheme = themeSelector.value;

        localStorage.setItem("schoolTheme", selectedTheme);

        applyTheme(selectedTheme);

    });

}


// ==========================================
// WEEK 10: COOKIES - LANGUAGE PREFERENCE
// ==========================================

function setCookie(name, value, days) {

    const maxAge = days * 24 * 60 * 60;

    document.cookie =
        name + "=" + encodeURIComponent(value) +
        "; max-age=" + maxAge +
        "; path=/; SameSite=Lax";

}

function getCookie(name) {

    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {

        const separatorIndex = cookie.indexOf("=");

        const cookieName = cookie.substring(0, separatorIndex).trim();

        const cookieValue = cookie.substring(separatorIndex + 1);

        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }

    }

    return null;

}

// Language preference demonstration
setCookie("schoolLanguage", "en", 30);

console.log("Saved language:", getCookie("schoolLanguage"));


// ==========================================
// WEEK 11: SECURITY AND ACCESSIBILITY
// ==========================================

// Prevent unsafe HTML insertion:
// Use textContent for user-provided text.
// Do not use innerHTML with untrusted input.

// Validate student task input before displaying it.
// Use allow-list validation where possible.

// Keyboard accessibility is supported through:
// 1. Semantic HTML
// 2. Visible focus indicators
// 3. Escape key menu support
// 4. Accessible navigation state

console.log("Weeks 7, 8, 9, 10 and 11 JavaScript loaded successfully!");
