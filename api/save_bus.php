<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$from = trim($data["from"] ?? "");
$to = trim($data["to"] ?? "");
$price = $data["price"] ?? "";
$time = trim($data["time"] ?? "");
$photo = trim($data["photo"] ?? "");

if ($from === "" || $to === "" || $price === "" || $time === "") {
    echo json_encode(["success" => false, "message" => "Please fill all fields correctly."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO bus_tickets (from_city, to_city, price, departure_time, photo) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssdss", $from, $to, $price, $time, $photo);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Bus ticket added successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Insert failed."]);
}
?>