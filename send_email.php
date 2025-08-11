<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Require PHPMailer files assuming the PHPMailer directory is in the same location
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = htmlspecialchars($_POST['name'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $subject = htmlspecialchars($_POST['subject'] ?? ''); // Added subject
    $message = htmlspecialchars($_POST['message'] ?? '');

    // Basic validation - check if required fields are not empty
    if (!$name || !$email || !$message) {
        echo json_encode(['success' => false, 'message' => 'Name, Email, and Message fields are required.']);
        exit;
    }

    $mail = new PHPMailer(true);
    try {
        //Server settings - Updated with petgas.com.co credentials
        $mail->isSMTP();
        $mail->Host = 'mail.petgas.com.co'; // Updated Host
        $mail->SMTPAuth = true;
        $mail->Username = 'contact@petgas.com.co'; // Updated Username
        $mail->Password = '^Ny!_u@w$^=+';       // Updated Password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // Using SMTPS for port 465
        $mail->Port = 465;                  // Updated Port

        //Recipients - Updated with petgas.com.co email
        $mail->setFrom('contact@petgas.com.co', 'Petgas Contact Form'); // Updated From email and name
        $mail->addAddress('contact@petgas.com.co'); // Recipient email

        //Content - Updated subject and body format
        $mail->isHTML(false); // Set email format to plain text
        $mail->Subject = "Contact Form Submission: " . $subject; // Include subject from form
        $mail->Body    = "Name: " . $name . "\n"
                       . "Email: " . $email . "\n"
                       . "Subject: " . $subject . "\n" // Include subject in body
                       . "Message: " . $message;

        $mail->send();
        echo json_encode(['success' => true, 'message' => 'Message has been sent']);
    } catch (Exception $e) {
        // Provide detailed error information
        echo json_encode(['success' => false, 'message' => 'Error sending message. Mailer Error: ' . $mail->ErrorInfo . ' Exception: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
