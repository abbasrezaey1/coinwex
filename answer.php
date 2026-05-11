<?php

function answer($question) {
    $apiKey = getenv('OPENAI_API_KEY');
    if (!$apiKey) {
        echo json_encode(array("error" => "Missing OPENAI_API_KEY."));
        return;
    }
    $url = 'https://api.openai.com/v1/chat/completions';

    $data = array(
        "model" => "gpt-3.5-turbo",
        "messages" => array(
            array("role" => "user", "content" => $question)
        ),
        "max_tokens" => 20
    );

    $headers = array(
        "Authorization: Bearer {$apiKey}",
        "Content-Type: application/json"
    );

    $curl = curl_init($url);
    curl_setopt($curl, CURLOPT_POST, 1);
    curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($curl, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);

    $response = curl_exec($curl);

    if (curl_errno($curl)) {
        echo 'Error:' . curl_error($curl);
    } else {
        $data = json_decode($response, true);

        if (isset($data['choices'][0]['message']['content'])) {
            $answer = $data['choices'][0]['message']['content'];
            // Store the asked question and response in a text file
            $log = "Question: " . $question . "\nResponse: " . $answer . "\n\n";
            file_put_contents('log.txt', $log, FILE_APPEND | LOCK_EX);

            // Convert the answer to a JSON array
            $answerArray = json_decode($answer, true);
            // Output the JSON array
            echo json_encode($answerArray);
        } else {
            $answer = 'Unexpected response format: ' . $response;
            echo json_encode(array("error" => $answer));
        }
    }

    curl_close($curl);
}

// Use isset() to check if the POST variable is set
if (isset($_POST['question'])) {
    $answer = answer('Please extract the needs of the client in his request and express in the form of 3 different adjectives in the context of the contract (each one less than 10 characters length) in array format [adjective-1, adjective-2, adjective-3] :' . $_POST['question']);

    $answer = str_replace('[', '', $answer);
    $answer = str_replace(']', '', $answer);

    // Correct syntax for explode function
    return json_encode(explode(',', $answer));
} else {
    echo json_encode(array("error" => "No question provided."));
}

?>
