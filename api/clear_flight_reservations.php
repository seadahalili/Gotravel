<?php
header("Content-Type: application/json");
include "../connect.php";

$conn->query("DELETE FROM flight_reservations");
echo json_encode(["success" => true]);
?>