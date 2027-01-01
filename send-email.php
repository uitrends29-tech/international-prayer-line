<?php
declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| INTERNATIONAL PRAYER LINE - GOD'S FAMILY
| Email Handler
|--------------------------------------------------------------------------
| Supported forms:
| 1. Prayer Request
| 2. Membership Form
| 3. Donation Form
|--------------------------------------------------------------------------
*/

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');


/*
|--------------------------------------------------------------------------
| JSON RESPONSE
|--------------------------------------------------------------------------
*/

function jsonResponse(int $status, array $data): void
{
    http_response_code($status);

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

    exit;
}

/*
|--------------------------------------------------------------------------
| REQUEST METHOD
|--------------------------------------------------------------------------
*/

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, [
        'success' => false,
        'message' => 'Invalid request method.'
    ]);
}

/*
|--------------------------------------------------------------------------
| LOAD CONFIGURATION AND PHPMailer
|--------------------------------------------------------------------------
*/

$configPath = __DIR__ . '/email-config.php';
$autoloadPath = __DIR__ . '/vendor/autoload.php';

if (!file_exists($configPath)) {
    jsonResponse(500, [
        'success' => false,
        'message' => 'Email configuration file not found.'
    ]);
}

if (!file_exists($autoloadPath)) {
    jsonResponse(500, [
        'success' => false,
        'message' => 'Email service is not configured correctly.'
    ]);
}

$config = require $configPath;

require_once $autoloadPath;

if (!is_array($config)) {
    jsonResponse(500, [
        'success' => false,
        'message' => 'Invalid email configuration.'
    ]);
}

/*
|--------------------------------------------------------------------------
| READ JSON INPUT
|--------------------------------------------------------------------------
*/

$rawInput = file_get_contents('php://input');

if ($rawInput === false || trim($rawInput) === '') {
    jsonResponse(400, [
        'success' => false,
        'message' => 'No form data received.'
    ]);
}

$data = json_decode($rawInput, true);

if (!is_array($data)) {
    jsonResponse(400, [
        'success' => false,
        'message' => 'Invalid form data.'
    ]);
}

/*
|--------------------------------------------------------------------------
| HONEYPOT SPAM PROTECTION
|--------------------------------------------------------------------------
| Keep a hidden field named "website" in your forms.
|--------------------------------------------------------------------------
*/

if (!empty($data['website'])) {
    // Return a generic success response to bots.
    jsonResponse(200, [
        'success' => true,
        'message' => 'Your submission has been received.'
    ]);
}

/*
|--------------------------------------------------------------------------
| FORM TYPE
|--------------------------------------------------------------------------
*/

$formType = strtolower(trim((string)($data['formType'] ?? '')));

$formTitles = [
    'prayer' => 'Prayer Request',
    'membership' => 'Membership Form',
    'donation' => 'Donation Form'
];

if (!array_key_exists($formType, $formTitles)) {
    jsonResponse(400, [
        'success' => false,
        'message' => 'Invalid form type.'
    ]);
}

$formTitle = $formTitles[$formType];

/*
|--------------------------------------------------------------------------
| SANITIZE FORM DATA
|--------------------------------------------------------------------------
*/

$cleanData = [];

foreach ($data as $key => $value) {
    if (!is_string($key)) {
        continue;
    }

    // Ignore nested objects and arrays.
    if (is_array($value) || is_object($value)) {
        continue;
    }

    if ($key === 'website') {
        continue;
    }

    $value = trim((string)$value);

    // Prevent excessively large submitted values.
    if (strlen($value) > 10000) {
        jsonResponse(400, [
            'success' => false,
            'message' => 'One or more form fields are too long.'
        ]);
    }

    $cleanData[$key] = $value;
}

/*
|--------------------------------------------------------------------------
| REQUIRED FIELD VALIDATION
|--------------------------------------------------------------------------
*/

if ($formType === 'prayer') {
    $requiredFields = [
        'fullName',
        'age',
        'stateCountry',
        'address',
        'mobile',
        'email',
        'prayerRequest'
    ];

    foreach ($requiredFields as $field) {
        if (
            !isset($cleanData[$field]) ||
            $cleanData[$field] === ''
        ) {
            jsonResponse(400, [
                'success' => false,
                'message' => 'Please complete all required fields.'
            ]);
        }
    }
}

/*
|--------------------------------------------------------------------------
| COMMON EMAIL VALIDATION
|--------------------------------------------------------------------------
*/

if (
    isset($cleanData['email']) &&
    $cleanData['email'] !== '' &&
    !filter_var($cleanData['email'], FILTER_VALIDATE_EMAIL)
) {
    jsonResponse(400, [
        'success' => false,
        'message' => 'Please enter a valid email address.'
    ]);
}

/*
|--------------------------------------------------------------------------
| MOBILE NUMBER VALIDATION
|--------------------------------------------------------------------------
*/

if (
    isset($cleanData['mobile']) &&
    $cleanData['mobile'] !== ''
) {
    $mobile = preg_replace('/[\s\-\(\)]/', '', $cleanData['mobile']);

    if (!preg_match('/^\+?[0-9]{7,15}$/', $mobile)) {
        jsonResponse(400, [
            'success' => false,
            'message' => 'Please enter a valid mobile number.'
        ]);
    }

    $cleanData['mobile'] = $mobile;
}

/*
|--------------------------------------------------------------------------
| AGE VALIDATION
|--------------------------------------------------------------------------
*/

if (
    isset($cleanData['age']) &&
    $cleanData['age'] !== ''
) {
    if (
        !ctype_digit($cleanData['age']) ||
        (int)$cleanData['age'] < 1 ||
        (int)$cleanData['age'] > 120
    ) {
        jsonResponse(400, [
            'success' => false,
            'message' => 'Please enter a valid age.'
        ]);
    }
}

/*
|--------------------------------------------------------------------------
| CHECK REQUIRED CONFIGURATION
|--------------------------------------------------------------------------
*/

$requiredConfig = [
    'smtp_host',
    'smtp_username',
    'smtp_password',
    'smtp_port',
    'from_email',
    'to_email'
];

foreach ($requiredConfig as $key) {
    if (!isset($config[$key]) || trim((string)$config[$key]) === '') {
        jsonResponse(500, [
            'success' => false,
            'message' => 'Email service configuration is incomplete.'
        ]);
    }
}

/*
|--------------------------------------------------------------------------
| EMAIL SUBJECT
|--------------------------------------------------------------------------
*/

$subject = 'New ' . $formTitle . ' - INTERNATIONAL PRAYER LINE';

/*
|--------------------------------------------------------------------------
| PREPARE EMAIL CONTENT
|--------------------------------------------------------------------------
*/

$submittedAt = date('d M Y, h:i A');

$displayFields = '';

$plainText = $formTitle . " - INTERNATIONAL PRAYER LINE - GOD'S FAMILY\n\n";

foreach ($cleanData as $key => $value) {
    if ($key === 'formType' || $value === '') {
        continue;
    }

    // Convert field names into readable labels.
    $label = preg_replace('/([a-z])([A-Z])/', '$1 $2', $key);
    $label = ucwords(str_replace(['_', '-'], ' ', $label));

    $safeLabel = htmlspecialchars(
        $label,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    );

    $safeValue = nl2br(
        htmlspecialchars(
            $value,
            ENT_QUOTES | ENT_SUBSTITUTE,
            'UTF-8'
        )
    );

    $displayFields .= '
        <tr>
            <td style="
                padding:12px;
                border:1px solid #E5E7EF;
                background:#F8F9FC;
                color:#010736;
                font-weight:600;
                width:35%;
                vertical-align:top;
            ">
                ' . $safeLabel . '
            </td>

            <td style="
                padding:12px;
                border:1px solid #E5E7EF;
                color:#010736;
                vertical-align:top;
                line-height:1.6;
            ">
                ' . $safeValue . '
            </td>
        </tr>
    ';

    $plainText .= $label . ': ' . $value . "\n\n";
}

/*
|--------------------------------------------------------------------------
| HTML EMAIL TEMPLATE
|--------------------------------------------------------------------------
*/

$htmlBody = '
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>' . htmlspecialchars($formTitle, ENT_QUOTES, 'UTF-8') . '</title>
</head>

<body style="
    margin:0;
    padding:25px 10px;
    background:#F8F9FC;
    font-family:Arial,Helvetica,sans-serif;
">

    <div style="
        max-width:650px;
        margin:0 auto;
        background:#FFFFFF;
        border:1px solid #E5E7EF;
        border-radius:10px;
        overflow:hidden;
    ">

        <!-- HEADER -->

        <div style="
            padding:28px 20px;
            text-align:center;
            background:#030164;
            border-bottom:5px solid #F4732A;
        ">

            <h1 style="
                margin:0;
                color:#FFFFFF;
                font-size:23px;
                line-height:1.4;
            ">
                INTERNATIONAL PRAYER LINE
            </h1>

            <p style="
                margin:8px 0 0;
                color:#FFFFFF;
                font-size:15px;
                font-weight:bold;
            ">
                GOD&#39;S FAMILY – THE UNIVERSAL FAMILY
            </p>

            <p style="
                margin:10px 0 0;
                color:#FFF0E7;
                font-size:13px;
            ">
                United in Prayer • Connected in Christ
            </p>

        </div>

        <!-- FORM TITLE -->

        <div style="padding:25px 22px 10px;">

            <h2 style="
                margin:0 0 10px;
                color:#030164;
                font-size:21px;
            ">
                New ' . htmlspecialchars($formTitle, ENT_QUOTES, 'UTF-8') . '
            </h2>

            <p style="
                margin:0;
                color:#555B75;
                font-size:14px;
                line-height:1.6;
            ">
                A new form submission has been received through the
                International Prayer Line website.
            </p>

        </div>

        <!-- SUBMITTED DETAILS -->

        <div style="padding:15px 22px 25px;">

            <table style="
                width:100%;
                border-collapse:collapse;
                font-size:14px;
            ">

                ' . $displayFields . '

            </table>

            <p style="
                margin:18px 0 0;
                color:#555B75;
                font-size:12px;
            ">
                Submitted on: ' . htmlspecialchars($submittedAt, ENT_QUOTES, 'UTF-8') . '
            </p>

        </div>

        <!-- FOOTER -->

        <div style="
            background:#F8F9FC;
            padding:22px;
            text-align:center;
            border-top:1px solid #E5E7EF;
        ">

            <p style="
                margin:0;
                font-size:15px;
                font-weight:bold;
                color:#030164;
            ">
                INTERNATIONAL PRAYER LINE
            </p>

            <p style="
                margin:6px 0 0;
                font-size:14px;
                color:#010736;
            ">
                GOD&#39;S FAMILY – THE UNIVERSAL FAMILY
            </p>

            <p style="
                margin:12px 0 0;
                font-size:13px;
                color:#555B75;
            ">
                WE LOVE, WE CARE, WE SHARE AND WE PRAY.
            </p>

            <p style="
                margin:8px 0 0;
                font-size:12px;
                color:#555B75;
            ">
                <a
                    href="https://www.internationalprayerline.org/"
                    style="color:#D95B19;text-decoration:none;"
                >
                    www.internationalprayerline.org
                </a>
            </p>

        </div>

    </div>

</body>
</html>
';

/*
|--------------------------------------------------------------------------
| SEND EMAIL USING PHPMailer
|--------------------------------------------------------------------------
*/

try {
    $mail = new PHPMailer(true);

    $mail->isSMTP();
    $mail->SMTPDebug = 0;

$mail->Debugoutput = function ($message, $level) {
    error_log("SMTP DEBUG [$level]: $message");
};
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;

    $mail->Username = $config['smtp_username'];
    $mail->Password = $config['smtp_password'];

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = (int)$config['smtp_port'];

    $mail->CharSet = 'UTF-8';

    /*
    |--------------------------------------------------------------------------
    | SENDER AND RECIPIENT
    |--------------------------------------------------------------------------
    */

    $mail->setFrom(
        $config['from_email'],
        "INTERNATIONAL PRAYER LINE - GOD'S FAMILY"
    );

    $mail->addAddress($config['to_email']);

    /*
    |--------------------------------------------------------------------------
    | REPLY-TO
    |--------------------------------------------------------------------------
    */

    if (
        isset($cleanData['email']) &&
        filter_var($cleanData['email'], FILTER_VALIDATE_EMAIL)
    ) {
        $replyName = $cleanData['fullName'] ?? 'Website Visitor';

        $mail->addReplyTo(
            $cleanData['email'],
            $replyName
        );
    }

    /*
    |--------------------------------------------------------------------------
    | EMAIL CONTENT
    |--------------------------------------------------------------------------
    */

    $mail->isHTML(true);

    $mail->Subject = $subject;
    $mail->Body = $htmlBody;
    $mail->AltBody = $plainText;

    $mail->send();

    jsonResponse(200, [
        'success' => true,
        'message' => 'Your form has been submitted successfully. Thank you for contacting International Prayer Line.'
    ]);


} catch (Exception $e) {

    error_log(
        'INTERNATIONAL PRAYER LINE SMTP ERROR: ' .
        $e->getMessage() .
        ' | PHPMailer: ' .
        ($mail->ErrorInfo ?? 'No additional information')
    );

    jsonResponse(500, [
        'success' => false,
        'message' => 'We could not send your form right now. Please try again later or contact us directly.'
    ]);

} catch (Throwable $e) {

    error_log(
        'INTERNATIONAL PRAYER LINE SERVER ERROR: ' .
        $e->getMessage()
    );

    jsonResponse(500, [
        'success' => false,
        'message' => 'A server error occurred. Please try again later.'
    ]);
}
