<?php
require "conexion.php";

$r = $conexion->query("SELECT * FROM valoraciones ORDER BY id DESC");
$datos = [];

while ($f = $r->fetch_assoc()) {
    $datos[] = $f;
}

echo json_encode($datos);
