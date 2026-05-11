<?php
header('Content-Type: application/json');

// Fake example data — you can fetch from DB or session later
$response = [
    "name" => "User", // e.g. Jouhn Smith
    "image" => "images/avt2.jpg",
    "verified" => false // change to true if verified
];

echo json_encode($response);
