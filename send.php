<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $to = 'gra.che.va@yandex.ru';

    $name = htmlspecialchars(trim($_POST['name'] ?? ''), ENT_QUOTES, 'UTF-8');
    $phone = htmlspecialchars(trim($_POST['phone'] ?? ''), ENT_QUOTES, 'UTF-8'); 
    $email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL); 
    $message = htmlspecialchars(trim($_POST['message'] ?? ''), ENT_QUOTES, 'UTF-8');

    if (!$name || !$phone || !$email) {
        echo 'Пожалуйста, заполните все обязательные поля корректно.';
        exit;
    }
    $subject = '=?UTF-8?B?' . base64_encode('Новая заявка с сайта') . '?=';
    
    $body = "Имя: {$name}\nТелефон: {$phone}\nEmail: {$email}\nСообщение:\n{$message}";

    $headers = "Content-Type: text/plain; charset=utf-8\r\n";
    $headers .= "From: noreply@" . $_SERVER['HTTP_HOST'] . "\r\n";
    $headers .= "Reply-To: {$email}\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo 'Сообщение отправлено';
    } else {
        echo 'Ошибка отправки';
    }
}
?>