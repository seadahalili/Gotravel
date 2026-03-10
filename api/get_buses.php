<?php
header("Content-Type: application/json");
include "../connect.php";

$result = $conn->query("SELECT * FROM bus_tickets ORDER BY id DESC");

$buses = [];

while ($row = $result->fetch_assoc()) {
    $buses[] = $row;
}

echo json_encode($buses);
?>