<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$title = trim($data["title"] ?? "");
$description = trim($data["description"] ?? "");
$price = $data["price"] ?? "";
$photo = trim($data["photo"] ?? "");
$from = trim($data["from"] ?? "");
$to = trim($data["to"] ?? "");
$departureTime = trim($data["departureTime"] ?? "");

if ($title === "" || $description === "" || $price === "" || $photo === "" || $from === "" || $to === "" || $departureTime === "") {
    echo json_encode(["success" => false, "message" => "Please fill all fields."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO flights (title, description, price, photo, from_city, to_city, departure_time) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssdssss", $title, $description, $price, $photo, $from, $to, $departureTime);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Flight added successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Insert failed."]);
}
?>