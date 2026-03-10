<?php
header("Content-Type: application/json");
include "../connect.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"] ?? 0;

$stmt = $conn->prepare("DELETE FROM flights WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Flight deleted successfully!"]);
} else {
    echo json_encode(["success" => false, "message" => "Delete failed."]);
}
?>