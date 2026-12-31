
<?php

$siteUrl = "https://www.internationalprayerline.org";
$siteName = "INTERNATIONAL PRAYER LINE – GOD'S FAMILY";

$defaultImage = "/social-preview.png";

$pages = [

    "/prayer-request" => [
        "title" => "Share Your Prayer Request",
        "description" => "Share your prayer request with International Prayer Line – God's Family. We are here to pray with you and support you through faith.",
        "image" => $defaultImage,
    ],

    "/about/contact-us" => [
        "title" => "Contact Us",
        "description" => "Get in touch with International Prayer Line – God's Family for prayer support, enquiries and fellowship.",
        "image" => $defaultImage,
    ],

    "/donation/membership-form" => [
        "title" => "Become a Member",
        "description" => "Become a member of God's Family. Join our universal prayer fellowship and be connected in Christ.",
        "image" => $defaultImage,
    ],

    "/donation/donation-form" => [
        "title" => "Support Our Ministry",
        "description" => "Support International Prayer Line – God's Family and help us continue our prayer, evangelism, love and compassion ministries.",
        "image" => $defaultImage,
    ],

];

// Identify requested page.
$requestPath = parse_url(
    $_SERVER["REQUEST_URI"] ?? "/",
    PHP_URL_PATH
);

$requestPath = rtrim($requestPath, "/");

if ($requestPath === "") {
    $requestPath = "/";
}

// Get page metadata.
$page = $pages[$requestPath] ?? [
    "title" => "International Prayer Line | God's Family – The Universal Family",
    "description" => "United in Prayer. Connected in Christ. International Prayer Line – God's Family shares God's love, care, compassion and salvation with people and families around the world.",
    "image" => $defaultImage,
];

// Prepare metadata.
$title = htmlspecialchars(
    $page["title"] . " | " . $siteName,
    ENT_QUOTES,
    "UTF-8"
);

$description = htmlspecialchars(
    $page["description"],
    ENT_QUOTES,
    "UTF-8"
);

$imageUrl = $siteUrl . $page["image"];

$image = htmlspecialchars(
    $imageUrl,
    ENT_QUOTES,
    "UTF-8"
);

$pageUrl = $siteUrl . (
    $requestPath === "/" ? "/" : $requestPath
);

$url = htmlspecialchars(
    $pageUrl,
    ENT_QUOTES,
    "UTF-8"
);

$escapedSiteName = htmlspecialchars(
    $siteName,
    ENT_QUOTES,
    "UTF-8"
);

header("Content-Type: text/html; charset=UTF-8");
header("Cache-Control: no-cache, no-store, must-revalidate");
header("X-Content-Type-Options: nosniff");

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title><?php echo $title; ?></title>

    <meta name="description" content="<?php echo $description; ?>">

    <meta name="robots" content="index, follow">

    <link rel="canonical" href="<?php echo $url; ?>">

    <!-- Open Graph -->
    <meta property="og:type" content="website">

    <meta property="og:site_name" content="<?php echo $escapedSiteName; ?>">

    <meta property="og:title" content="<?php echo $title; ?>">

    <meta property="og:description" content="<?php echo $description; ?>">

    <meta property="og:url" content="<?php echo $url; ?>">

    <meta property="og:image" content="<?php echo $image; ?>">

    <meta property="og:image:secure_url" content="<?php echo $image; ?>">

    <meta property="og:image:type" content="image/png">

    <meta property="og:image:width" content="1200">

    <meta property="og:image:height" content="630">

    <meta property="og:image:alt" content="<?php echo $title; ?>">

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image">

    <meta name="twitter:title" content="<?php echo $title; ?>">

    <meta name="twitter:description" content="<?php echo $description; ?>">

    <meta name="twitter:image" content="<?php echo $image; ?>">

</head>

<body>

    <p><?php echo $title; ?></p>

</body>

</html>
