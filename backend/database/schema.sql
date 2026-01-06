-- Barangay Blotter Management System Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS barangay_blotter;
USE barangay_blotter;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role ENUM('Admin', 'Staff', 'Viewer') DEFAULT 'Staff',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Cases table
CREATE TABLE IF NOT EXISTS cases (
  id INT PRIMARY KEY AUTO_INCREMENT,
  case_number VARCHAR(20) UNIQUE NOT NULL,
  complainant_name VARCHAR(200) NOT NULL,
  complainant_address TEXT,
  complainant_contact VARCHAR(50),
  accused_name VARCHAR(200) NOT NULL,
  accused_address TEXT,
  accused_contact VARCHAR(50),
  incident_date DATE NOT NULL,
  incident_location TEXT NOT NULL,
  incident_description TEXT NOT NULL,
  evidence TEXT,
  status ENUM('Pending', 'Open', 'Closed') DEFAULT 'Pending',
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  related_id INT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_case_status ON cases(status);
CREATE INDEX idx_case_number ON cases(case_number);
CREATE INDEX idx_case_created_at ON cases(created_at);
CREATE INDEX idx_notification_user ON notifications(user_id);
CREATE INDEX idx_notification_read ON notifications(is_read);
CREATE INDEX idx_notification_created_at ON notifications(created_at);

-- Insert default admin user (password: admin123)
-- Password hash for 'admin123' using bcrypt (10 rounds)
-- To generate a new hash, use: bcrypt.hashSync('your_password', 10)
-- IMPORTANT: Replace this hash with your own secure password hash
INSERT INTO users (username, email, password, first_name, last_name, role) 
VALUES ('admin', 'admin@barangay.gov', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Admin', 'User', 'Admin')
ON DUPLICATE KEY UPDATE username=username;

-- Note: The above hash is for 'admin123'
-- For production, generate a new hash with a strong password

