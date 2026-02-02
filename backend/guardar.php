<?php
require "conexion.php";

$titulo = trim($_POST["titulo"] ?? "");
$tipo = $_POST["tipo"] ?? "";
$valoracion = intval($_POST["valoracion"] ?? 0);
$opinion = trim($_POST["opinion"] ?? "");
$imagen = trim($_POST["imagen"] ?? "");
$id = $_POST["id"] ?? null;

/* ===== VALIDACIÓN BACK ===== */
if ($titulo === "" || $valoracion < 1 || $valoracion > 5) {
    echo json_encode(["ok" => false]);
    exit;
}

if ($id) {
    $sql = "UPDATE valoraciones 
            SET titulo=?, tipo=?, valoracion=?, opinion=?, imagen=?
            WHERE id=?";
    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ssissi", $titulo, $tipo, $valoracion, $opinion, $imagen, $id);
} else {
    $sql = "INSERT INTO valoraciones (titulo, tipo, valoracion, opinion, imagen)
            VALUES (?, ?, ?, ?, ?)";
    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ssiss", $titulo, $tipo, $valoracion, $opinion, $imagen);
}

$stmt->execute();
echo json_encode(["ok" => true]);
