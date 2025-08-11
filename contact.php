<?php
// Usar PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Configuración de entorno
$environment = 'development'; // Cambiar a 'production' en producción

// Configuración de errores según el entorno
if ($environment === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
    ini_set('log_errors', 1);
    ini_set('error_log', 'php_errors.log');
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 0);
}

// Configuración de CORS
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
header('Access-Control-Max-Age: 3600');

// Manejar solicitud OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Función para enviar respuestas JSON
function sendJsonResponse($success, $data = null, $statusCode = 200) {
    http_response_code($statusCode);
    
    $response = ['success' => $success];
    if ($success) {
        $response['message'] = $data;
    } else {
        $response['error'] = $data;
    }
    
    echo json_encode($response);
    exit();
}

// Si es una petición POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Obtener datos del POST
        $input = [];
        if (!empty($_POST)) {
            $input = $_POST;
        } else {
            $json = file_get_contents('php://input');
            $input = json_decode($json, true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                throw new Exception('Formato JSON inválido');
            }
        }

        // Validar campos requeridos
        $required = ['name', 'email', 'message'];
        $missing = [];
        foreach ($required as $field) {
            if (empty($input[$field])) {
                $missing[] = $field;
            }
        }

        if (!empty($missing)) {
            sendJsonResponse(false, 'Faltan campos requeridos: ' . implode(', ', $missing), 400);
        }

        // Validar email
        if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
            sendJsonResponse(false, 'El correo electrónico no es válido', 400);
        }

        // Cargar PHPMailer
        require 'PHPMailer/src/Exception.php';
        require 'PHPMailer/src/PHPMailer.php';
        require 'PHPMailer/src/SMTP.php';

        $mail = new PHPMailer(true);

        try {
            // Configuración del servidor SMTP
            $mail->isSMTP();
            $mail->Host = 'mail.petgas.com.mx';
            $mail->SMTPAuth = true;
            $mail->Username = 'contacto@petgas.com.mx';
            $mail->Password = 'NyeaR[QcW;tP';
            $mail->SMTPSecure = 'ssl';
            $mail->Port = 465;
            $mail->CharSet = 'UTF-8';
            
            // Configuración de depuración según el entorno
            if ($environment === 'development') {
                $mail->SMTPDebug = 2;
                $mail->Debugoutput = function($str, $level) {
                    error_log("PHPMailer: $str");
                };
            }

            // Remitente y destinatario
            $mail->setFrom('contacto@petgas.com.mx', 'PETGAS Web');
            $mail->addAddress('contacto@petgas.com.mx', 'Contacto PETGAS');
            $mail->addReplyTo($input['email'], $input['name']);
            
            // Contenido
            $mail->isHTML(true);
            $mail->Subject = 'Nuevo mensaje de contacto' . (!empty($input['subject']) ? ': ' . $input['subject'] : '');
            
            // Cuerpo del mensaje en HTML
            $mail->Body = "
                <h2>Nuevo mensaje de contacto</h2>
                <p><strong>Nombre:</strong> " . htmlspecialchars($input['name']) . "</p>
                <p><strong>Email:</strong> " . htmlspecialchars($input['email']) . "</p>
                <p><strong>Teléfono:</strong> " . (!empty($input['phone']) ? htmlspecialchars($input['phone']) : 'No proporcionado') . "</p>
                <p><strong>Mensaje:</strong></p>
                <p>" . nl2br(htmlspecialchars($input['message'])) . "</p>
            ";
            
            // Versión alternativa sin HTML
            $mail->AltBody = "Nuevo mensaje de contacto\n\n" .
                            "Nombre: " . $input['name'] . "\n" .
                            "Email: " . $input['email'] . "\n" .
                            "Teléfono: " . (!empty($input['phone']) ? $input['phone'] : 'No proporcionado') . "\n\n" .
                            "Mensaje:\n" . $input['message'] . "\n\n" .
                            "Este mensaje fue enviado desde el formulario de contacto del sitio web.";
            
            // Enviar el correo
            $mail->send();
            
            // Registrar el envío exitoso
            error_log("Correo enviado exitosamente a: contacto@petgas.com.mx");
            
            // Enviar respuesta de éxito
            sendJsonResponse(true, '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
            
        } catch (Exception $e) {
            $error_message = 'No se pudo enviar el mensaje. Por favor, inténtalo de nuevo más tarde.';
            $debug_message = 'Error PHPMailer: ' . $e->getMessage() . ' | ' . $mail->ErrorInfo;
            
            error_log($debug_message);
            
            if ($environment === 'development') {
                sendJsonResponse(false, $debug_message, 500);
            } else {
                sendJsonResponse(false, $error_message, 500);
            }
        }

    } catch (Exception $e) {
        error_log('Error en contact.php: ' . $e->getMessage());
        
        if ($environment === 'development') {
            sendJsonResponse(false, $e->getMessage(), 500);
        } else {
            sendJsonResponse(false, 'Error interno del servidor', 500);
        }
    }
} else {
    sendJsonResponse(false, 'Método no permitido', 405);
}
?>
