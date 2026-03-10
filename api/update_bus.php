<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;
$from = trim($data["from"] ?? "");
$to = trim($data["to"] ?? "");
$price = $data["price"] ?? "";
$time = trim($data["time"] ?? "");
$photo = trim($data["photo"] ?? "");

$stmt = $conn->prepare("UPDATE bus_tickets SET from_city=?, to_city=?, price=?, departure_time=?, photo=? WHERE id=?");
$stmt->bind_param("ssdssi", $from, $to, $price, $time, $photo, $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Bus ticket updated successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Update failed."]);
}
?>