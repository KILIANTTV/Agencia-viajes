<?php
require 'db_connect.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    $name = strip_tags(trim($data['name']));
    $email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
    $message = strip_tags(trim($data['message']));

    $errors = [];

    // Validar nombre (solo letras y espacios, mínimo 2 caracteres)
    if (strlen($name) < 2 || !preg_match("/^[a-zA-Z\sñÑáéíóúÁÉÍÓÚ]+$/", $name)) {
        $errors[] = "El nombre debe tener al menos 2 letras y solo contener caracteres alfabéticos.";
    }

    // Validar email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "El formato del correo electrónico no es válido.";
    }

    // Validar mensaje (mínimo 10 caracteres)
    if (strlen($message) < 10) {
        $errors[] = "El mensaje es muy corto. Por favor detalla un poco más (mínimo 10 caracteres).";
    }

    if (empty($errors)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO contact_messages (name, email, message) VALUES (:name, :email, :message)");
            $stmt->execute(['name' => $name, 'email' => $email, 'message' => $message]);
            echo json_encode(["status" => "success", "message" => "Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto."]);
        } catch (PDOException $e) {
            error_log("Database Error: " . $e->getMessage()); // Log error for admin
            echo json_encode(["status" => "error", "message" => "Hubo un problema técnico al enviar el mensaje. Inténtalo más tarde."]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => implode("\n", $errors)]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Método no permitido."]);
}
?>