
<?php
session_start();

if (!isset($_SESSION["visits"])) {
    $_SESSION["visits"] = 0;
}

$_SESSION["visits"]++;

include "header.php";
?>

<h2>PHP Session Counter</h2>

<p>
    You have opened this page
    <strong><?= $_SESSION["visits"] ?></strong>
    times.
</p>

<p>Refresh this page to increase the counter.</p>

<?php include "footer.php"; ?>
