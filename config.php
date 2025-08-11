<?php
// Configuración de rutas base
define('BASE_URL', 'https://www.petgas.com.mx/petgas');
define('LOCAL_MODE', false); // Modo producción

// Función para obtener la ruta correcta de los recursos
function asset($path) {
    if (LOCAL_MODE) {
        return '/' . ltrim($path, '/');
    }
    return BASE_URL . '/' . ltrim($path, '/');
}

// Función para imágenes
function img($path) {
    return asset('img/' . ltrim($path, '/'));
}
?>
