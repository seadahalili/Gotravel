<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;
$title = trim($data["title"] ?? "");
$description = trim($data["description"] ?? "");
$price = $data["price"] ?? "";
$photo = trim($data["photo"] ?? "");
$from = trim($data["from"] ?? "");
$to = trim($data["to"] ?? "");
$departureTime = trim($data["departureTime"] ?? "");

$stmt = $conn->prepare("UPDATE flights SET title=?, description=?, price=?, photo=?, from_city=?, to_city=?, departure_time=? WHERE id=?");
$stmt->bind_param("ssdssssi", $title, $description, $price, $photo, $from, $to, $departureTime, $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Flight updated successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Update failed."]);
}
?>