<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once __DIR__ . '/../src/Controllers/KPIController.php';

$requestUri = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

// Basic Router
if ($method === 'GET' && strpos($requestUri, '/api/kpi/roa') !== false) {
    $controller = new KPIController();
    echo $controller->getROA();
} else {
    http_response_code(404);
    echo json_encode(["message" => "Not Found"]);
}
