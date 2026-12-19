<?php
$search = "";

if ($_SERVER["REQUEST_METHOD"] === "GET" && isset($_GET["q"])) {
    $search = trim($_GET["q"]);
}

include "header.php";
?>

<h2>School Search</h2>

<form method="get" action="search.php">
    <label for="q">Enter search term:</label>
    <input type="text" id="q" name="q">
    <button type="submit">Search</button>
</form>

<?php if ($search !== ""): ?>
    <p>You searched for:
        <?= htmlspecialchars($search) ?>
    </p>
<?php endif; ?>

<?php include "footer.php"; ?>