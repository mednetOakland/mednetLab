<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/src/Exception.php';
require '../PHPMailer/src/PHPMailer.php';
require '../PHPMailer/src/SMTP.php';

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Sanitize user input
    $name = htmlspecialchars($_POST['name'] ?? 'N/A');
    $email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
    $phone = htmlspecialchars($_POST['phone'] ?? 'N/A');
    $appointment_date = htmlspecialchars($_POST['date'] ?? 'N/A');
    $department = htmlspecialchars($_POST['department'] ?? 'N/A');
    $doctor = htmlspecialchars($_POST['doctor'] ?? 'N/A');
    $message = htmlspecialchars($_POST['message'] ?? 'N/A');

    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Error: Invalid email address.";
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // SMTP server configuration
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'prajubhagat375@gmail.com'; // Your Gmail
        $mail->Password   = 'ztkd qaux ueuv lrxs';      // Gmail App Password
        $mail->SMTPSecure = 'tls';
        $mail->Port       = 587;

        // SSL options to allow self-signed certificates (optional)
        $mail->SMTPOptions = [
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true,
            ],
        ];

        // Sender and recipient
        $mail->setFrom('prajubhagat375@gmail.com', 'Appointment Form');
        $mail->addAddress('prajubhagat375@gmail.com'); // Receiving email
        $mail->addReplyTo($email, $name);             // Reply goes to user

        // Email subject and body
        $mail->isHTML(true);
        $mail->Subject = "New Appointment Request from $name";
        $mail->Body    = "
            <h2>Online Appointment Request</h2>
            <p><strong>Name:</strong> $name</p>
            <p><strong>Email:</strong> $email</p>
            <p><strong>Phone:</strong> $phone</p>
            <p><strong>Appointment Date:</strong> $appointment_date</p>
            <p><strong>Department:</strong> $department</p>
            <p><strong>Doctor:</strong> $doctor</p>
            <p><strong>Message:</strong><br>$message</p>
        ";

        $mail->AltBody = 
            "Online Appointment Request\n" .
            "Name: $name\n" .
            "Email: $email\n" .
            "Phone: $phone\n" .
            "Appointment Date: $appointment_date\n" .
            "Department: $department\n" .
            "Doctor: $doctor\n" .
            "Message: $message\n";

        // Send the email
        $mail->send();
        echo "success";
    } catch (Exception $e) {
        echo "Error: {$mail->ErrorInfo}";
    }

} else {
    echo "Invalid request method.";
}
?>
