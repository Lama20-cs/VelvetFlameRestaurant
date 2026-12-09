CREATE DATABASE IF NOT EXISTS velvet_flame;

USE velvet_flame;

CREATE TABLE IF NOT EXISTS ratings (
    rating_id INT AUTO_INCREMENT PRIMARY KEY,
    guest_name VARCHAR(100) NOT NULL,
    guest_email VARCHAR(100) NOT NULL,
    star_rating INT NOT NULL,
    liked VARCHAR(255),
    review_comment TEXT
);
