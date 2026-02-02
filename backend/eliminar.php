<?php
require "conexion.php";

$id = $_POST["id"] ?? "";

if ($id) {
    $stmt = $conexion->prepare("DELETE FROM valoraciones WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
}

echo json_encode(["ok" => true]);
