<?php

header("Access-Control-Allow-Origin: *"); // 👈 allow requests from anywhere
// Return as plain text
header('Content-Type: text/plain');
// Simple fixed balance (can be updated later to DB/API)
$balance = 00.00;


echo $balance;
