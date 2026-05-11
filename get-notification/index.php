<?php
header('Content-Type: application/json');

$notifications = [

    
    [
        "text" => "Cointex to just tick size and trading amount precision of spots/margins and perpetual swaps",
        "time" => "2 days ago",
        "unread" => false
    ],
    [
        "text" => "Cointex to adjust components of several indexes",
        "time" => "2 days ago",
        "unread" => true
    ],
    [
        "text" => "Cointex to just tick size and trading amount precision of spots/margins and perpetual swaps",
        "time" => "7 days ago",
        "unread" => true
    ],
    [
        "text" => "Cointex to adjust components of several indexes",
        "time" => "13 days ago",
        "unread" => false
    ],
    [
        "text" => "Cryptex wallet uses Achain network service",
        "time" => "13 days ago",
        "unread" => false
    ],
    [
        "text" => "Cointex to adjust components of several indexes",
        "time" => "19 days ago",
        "unread" => false
    ]
];

echo json_encode($notifications);
