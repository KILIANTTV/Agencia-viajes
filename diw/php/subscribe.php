<?php
require 'db_connect.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);

    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO subscribers (email) VALUES (:email)");
            $stmt->execute(['email' => $email]);
            echo json_encode(["status" => "success", "message" => "¡Gracias por suscribirte a nuestra newsletter! Recibirás noticias pronto."]);
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                echo json_encode(["status" => "warning", "message" => "Este correo electrónico ya está registrado en nuestra lista."]);
            } else {
                error_log("Database Error: " . $e->getMessage());
                echo json_encode(["status" => "error", "message" => "Hubo un error al procesar tu suscripción."]);
            }
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Por favor, introduce una dirección de correo electrónico válida."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Método no permitido."]);
}
?>