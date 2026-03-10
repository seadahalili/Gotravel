<?php
header("Content-Type: application/json");
include "../connect.php";

$result = $conn->query("SELECT * FROM flights ORDER BY id DESC");

$flights = [];

while ($row = $result->fetch_assoc()) {
    $flights[] = $row;
}

echo json_encode($flights);
?>