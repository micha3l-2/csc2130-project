
<?php
session_start();

require_once "users.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";

    if (
        isset($users[$email]) &&
        password_verify($password, $users[$email]["password"])
    ) {

        session_regenerate_id(true);

        $_SESSION["user_id"] = $users[$email]["id"];
        $_SESSION["name"] = $users[$email]["name"];

        header("Location: dashboard.php");
        exit;

    } else {
        $error = "Wrong email or password.";
    }
}

include "header.php";
?>

<h2>Student Login</h2>

<?php if ($error !== ""): ?>
    <p style="color: red;">
        <?= htmlspecialchars($error) ?>
    </p>
<?php endif; ?>

<form method="post" action="login.php">

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <br><br>

    <label for="password">Password:</label>
    <input type="password" id="password" name="password" required>

    <br><br>

    <button type="submit">Login</button>

</form>

<?php include "footer.php"; ?>
