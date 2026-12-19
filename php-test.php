
<?php
function result($mark) {
    if ($mark >= 70) {
        return "Distinction";
    } elseif ($mark >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

$studentMark = 64;
$studentResult = result($studentMark);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>PHP Functions</title>
</head>
<body>

    <h1>Student Performance</h1>

    <p>Marks: <?php echo $studentMark; ?></p>
    <p>Result: <?php echo $studentResult; ?></p>

</body>
</html>
