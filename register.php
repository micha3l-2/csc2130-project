
<?php
$errors = [];
$name = "";
$email = "";
$phone = "";
$age = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = trim($_POST["fullname"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $phone = trim($_POST["phone"] ?? "");
    $age = trim($_POST["age"] ?? "");

    if (strlen($name) < 3) {
        $errors[] = "Name must have at least 3 characters.";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Enter a valid email address.";
    }

    if (!preg_match("/^0[17][0-9]{8}$/", $phone)) {
        $errors[] = "Enter a valid Kenyan phone number.";
    }

    if (
        !filter_var($age, FILTER_VALIDATE_INT) ||
        (int)$age < 16 ||
        (int)$age > 100
    ) {
        $errors[] = "Age must be between 16 and 100.";
    }
}

include "header.php";
?>

<h2>Student Registration</h2>

<form method="post" action="register.php">

    <label for="fullname">Full Name:</label>
    <input
        type="text"
        id="fullname"
        name="fullname"
        value="<?= htmlspecialchars($name) ?>"
    >
    <br><br>

    <label for="email">Email:</label>
    <input
        type="text"
        id="email"
        name="email"
        value="<?= htmlspecialchars($email) ?>"
    >
    <br><br>

    <label for="phone">Phone:</label>
    <input
        type="text"
        id="phone"
        name="phone"
        value="<?= htmlspecialchars($phone) ?>"
    >
    <br><br>

    <label for="age">Age:</label>
    <input
        type="number"
        id="age"
        name="age"
        value="<?= htmlspecialchars($age) ?>"
    >
    <br><br>

    <button type="submit">Register</button>

</form>

<?php if (!empty($errors)): ?>

    <h2>Please correct these errors:</h2>

    <ul>
        <?php foreach ($errors as $error): ?>
            <li><?= htmlspecialchars($error) ?></li>
        <?php endforeach; ?>
    </ul>

<?php elseif ($_SERVER["REQUEST_METHOD"] === "POST"): ?>

    <h2>Registration successful!</h2>
    <p>Welcome, <?= htmlspecialchars($name) ?>.</p>

<?php endif; ?>

<?php include "footer.php"; ?>
