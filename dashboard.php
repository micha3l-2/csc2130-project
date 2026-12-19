
<?php
session_start();

if (!isset($_SESSION["user_id"])) {
    header("Location: login.php");
    exit;
}

include "header.php";
?>

<h2>Student Dashboard</h2>

<h3>
    Welcome, <?= htmlspecialchars($_SESSION["name"]) ?>!
</h3>

<p>You have successfully logged in.</p>

<p>This is a protected page.</p>

<a href="logout.php">Logout</a>

<?php include "footer.php"; ?>
