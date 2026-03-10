<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$busId = $data["bus_id"] ?? 0;
$userEmail = trim($data["user_email"] ?? "");
$bookingDate = trim($data["booking_date"] ?? "");

if (!$busId || $bookingDate === "") {
    echo json_encode(["success" => false, "message" => "Missing reservation data."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO bus_reservations (bus_id, user_email, booking_date) VALUES (?, ?, ?)");
$stmt->bind_param("iss", $busId, $userEmail, $bookingDate);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Bus reservation saved successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Reservation failed."]);
}
?>