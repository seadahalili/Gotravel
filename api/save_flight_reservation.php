<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);

$flightId = $data["flight_id"] ?? 0;
$userEmail = trim($data["user_email"] ?? "");
$flightClass = trim($data["flight_class"] ?? "");
$bookingDate = trim($data["booking_date"] ?? "");

if (!$flightId || $flightClass === "" || $bookingDate === "") {
    echo json_encode(["success" => false, "message" => "Missing reservation data."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO flight_reservations (flight_id, user_email, flight_class, booking_date) VALUES (?, ?, ?, ?)");
$stmt->bind_param("isss", $flightId, $userEmail, $flightClass, $bookingDate);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Reservation saved successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Reservation failed."]);
}
?>