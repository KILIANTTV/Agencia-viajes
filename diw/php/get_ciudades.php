<?php
require_once 'db_connect.php';

header('Content-Type: application/json');

if (!isset($_GET['continente_id'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Falta el parámetro continente_id']);
    exit;
}

$continente_id = intval($_GET['continente_id']);

try {
    $stmt = $pdo->prepare("SELECT * FROM ciudades WHERE continente_id = :continente_id");
    $stmt->execute(['continente_id' => $continente_id]);
    $ciudades = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($ciudades);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al obtener las ciudades: ' . $e->getMessage()]);
}
?>