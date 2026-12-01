-- ExploreWithUs database
CREATE DATABASE IF NOT EXISTS explorewithus
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE explorewithus;

-- ---------------------------------------------------
-- Treks
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS treks (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(150) NOT NULL,
  start_location VARCHAR(100) NOT NULL,
  destination    VARCHAR(100) NOT NULL,
  trek_date      DATE         NOT NULL,
  duration       VARCHAR(50)  NOT NULL,
  price          DECIMAL(10,2) NOT NULL,
  difficulty     ENUM('easy','moderate','difficult') NOT NULL,
  image_url      VARCHAR(500) NULL,
  is_active      TINYINT(1)   NOT NULL DEFAULT 1,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------
-- Bookings
-- ---------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  trek_id      INT UNSIGNED NOT NULL,
  full_name    VARCHAR(100) NOT NULL,
  mobile       CHAR(10)     NOT NULL,
  num_people   TINYINT UNSIGNED NOT NULL,
  total_price  DECIMAL(10,2) NOT NULL,
  status       ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_trek
    FOREIGN KEY (trek_id) REFERENCES treks(id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_bookings_trek (trek_id),
  INDEX idx_bookings_mobile (mobile)
) ENGINE=InnoDB;

-- ---------------------------------------------------
-- Sample data (only inserted when the table is empty)
-- ---------------------------------------------------
INSERT INTO treks (name, start_location, destination, trek_date, duration, price, difficulty, image_url)
SELECT * FROM (
  SELECT 'Rajgad Sunrise Trek' AS name, 'Pune' AS start_location, 'Rajgad' AS destination,
         '2026-12-20' AS trek_date, '1 Day' AS duration, 799.00 AS price, 'moderate' AS difficulty,
         'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu2uNR60gRMT30P3DRBt0lB93pyT6VkZCax0HcCyT83g&s=10' AS image_url
  UNION ALL
  SELECT 'Sinhagad Explorer', 'Pune', 'Sinhagad',
         '2026-12-27', 'Half Day', 499.00, 'easy',
         'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRciIZfup6bMBtJK0Q2TvzxHfvegbP7MaCJm8-NPSmmuw&s=10'
  UNION ALL
  SELECT 'Torna Adventure Trek', 'Pune', 'Torna',
         '2027-01-03', '1 Day', 999.00, 'difficult',
         'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGrBzo2qTIlfus8fYVhBjDy9XoOLR1h5_N332cQYB3PQ&s=10'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM treks);
