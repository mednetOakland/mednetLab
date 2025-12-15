<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/../PHPMailer/src/Exception.php';
require __DIR__ . '/../PHPMailer/src/PHPMailer.php';
require __DIR__ . '/../PHPMailer/src/SMTP.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(403);
    echo 'error';
    exit;
}

$name    = $_POST['name'] ?? '';
$email   = $_POST['email'] ?? '';
$subject = $_POST['subject'] ?? 'Contact';
$message = $_POST['message'] ?? '';

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'prajubhagat375@gmail.com';
    $mail->Password = 'ztkdqauxueuvlrxs'; // NO SPACES
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    // Gmail rule
    $mail->setFrom('prajubhagat375@gmail.com', 'Website Form');
    $mail->addAddress('prajubhagat375@gmail.com');
    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body = "
        <b>Name:</b> {$name}<br>
        <b>Email:</b> {$email}<br><br>
        <b>Message:</b><br>{$message}
    ";

    $mail->send();
    echo 'success';

} catch (Exception $e) {
    http_response_code(500);
    echo $e->getMessage(); // SHOW REAL ERROR
}
