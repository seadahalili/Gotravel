<?php
include "connect.php";

$name = $_POST['name'];
$email = $_POST['email'];
$service = $_POST['service'];

$sql = "INSERT INTO bookings (name, email, service)
VALUES ('$name', '$email', '$service')";

if ($conn->query($sql) === TRUE) {
    echo "Data saved successfully!";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>