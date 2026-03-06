<?php
require_once 'db_connect.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM continentes");
    $continentes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($continentes);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al obtener los continentes: ' . $e->getMessage()]);
}
?>