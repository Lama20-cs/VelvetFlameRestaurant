<?php

// Database connection settings
define("DB_HOST", "localhost");
define("DB_USER", "root");
define("DB_PASS", "");
define("DB_NAME", "velvet_flame");

// Connect to MySQL database
$conn = mysqli_connect(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Stop execution if connection fails
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

echo "Connected successfully!";

// Handle POST form submissions
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['form_type'])) {

    // Insert guest rating data
    if ($_POST['form_type'] == "rating") {

        $name = $_POST['guestName'];
        $email = $_POST['guestEmail'];
        $rating = $_POST['starRating'];
        $liked = implode(", ", $_POST['liked'] ?? []);
        $comment = $_POST['reviewComment'];

        $sql = "INSERT INTO ratings
        (guest_name, guest_email, star_rating, liked, review_comment)
        VALUES ('$name', '$email', '$rating', '$liked', '$comment')";

    } 
    
    // Insert order or table reservation data
    elseif ($_POST['form_type'] == "order") {

        $name = $_POST['custName'];
        $email = $_POST['custEmail'];
        $phone = $_POST['custPhone'];
        $service = $_POST['serviceType'];
        $date = !empty($_POST['visitDate']) ? $_POST['visitDate'] : NULL;
        $guests = $_POST['guests'];
        $dish = $_POST['favDish'];
        $seating = $_POST['seating'];
        $addon = implode(", ", $_POST['addon'] ?? []);
        $spice = $_POST['spiceRange'];
        $notes = $_POST['notes'];

        $sql = "INSERT INTO orders
        (cust_name, cust_email, cust_phone, service_type,
        visit_date, guests, fav_dish, seating, addon,
        spice_level, notes)
        VALUES ('$name', '$email', '$phone', '$service',
        " . ($date === NULL ? "NULL" : "'$date'") . ",
        '$guests', '$dish', '$seating', '$addon',
        '$spice', '$notes')";

    }

    // Run SQL query and show result
    if (mysqli_query($conn, $sql)) {
        echo "<br>Data inserted successfully!";
    } else {
        echo "<br>Error: " . mysqli_error($conn);
    }

}

// Close database connection
mysqli_close($conn);

?>