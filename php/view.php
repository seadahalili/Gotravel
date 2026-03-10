<?php
include "connect.php";

$sql = "SELECT * FROM bookings ORDER BY id DESC";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Saved Bookings</title>
</head>
<body>
    <h1>Saved Bookings</h1>

    <?php
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            echo "<p>";
            echo "Name: " . $row["name"] . "<br>";
            echo "Email: " . $row["email"] . "<br>";
            echo "Service: " . $row["service"] . "<br>";
            echo "Date: " . $row["created_at"];
            echo "</p><hr>";
        }
    } else {
        echo "No bookings found.";
    }

    $conn->close();
    ?>
</body>
</html>