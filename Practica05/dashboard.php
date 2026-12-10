<?php
session_start();
if (!isset($_SESSION['usuario_id'])) {
    header("Location: login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Panel SGTM</title>
</head>
<body style="font-family: sans-serif; background: #061433; color: white; padding: 2rem;">
    <h1>Bienvenido al sistema, <?= htmlspecialchars($_SESSION['usuario_nombre']) ?></h1>
    <a href="logout.php" style="color: #00c4d6;">Cerrar sesión</a>
</body>
</html>