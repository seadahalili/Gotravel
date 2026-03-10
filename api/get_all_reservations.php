<?php
header("Content-Type: application/json");
include "../connect.php";

$flightReservations = [];
$busReservations = [];

$flightQuery = "
SELECT fr.id, fr.user_email, fr.flight_class, fr.booking_date, fr.created_at,
       f.title, f.photo, f.price, f.from_city, f.to_city, f.departure_time
FROM flight_reservations fr
JOIN flights f ON fr.flight_id = f.id
ORDER BY fr.id DESC
";
$result1 = $conn->query($flightQuery);

while ($row = $result1->fetch_assoc()) {
    $flightReservations[] = $row;
}

$busQuery = "
SELECT br.id, br.user_email, br.booking_date, br.created_at,
       b.photo, b.price, b.from_city, b.to_city, b.departure_time
FROM bus_reservations br
JOIN bus_tickets b ON br.bus_id = b.id
ORDER BY br.id DESC
";
$result2 = $conn->query($busQuery);

while ($row = $result2->fetch_assoc()) {
    $busReservations[] = $row;
}

echo json_encode([
    "flights" => $flightReservations,
    "buses" => $busReservations
]);
?>