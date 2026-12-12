CREATE DATABASE velvet_flame;

USE velvet_flame;

CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guest_name VARCHAR(100),
    guest_email VARCHAR(100),
    star_rating INT,
    liked VARCHAR(100),
    review_comment TEXT
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cust_name VARCHAR(100),
    cust_email VARCHAR(100),
    cust_phone VARCHAR(20),
    service_type VARCHAR(50),
    visit_date DATE NULL,
    guests INT,
    fav_dish VARCHAR(100),
    seating VARCHAR(50),
    addon VARCHAR(100),
    spice_level INT,
    notes TEXT
);