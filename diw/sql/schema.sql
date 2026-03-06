CREATE DATABASE IF NOT EXISTS miviaje_db;
USE miviaje_db;

CREATE TABLE IF NOT EXISTS subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reset tables for clean dev environment
DROP TABLE IF EXISTS viajes1dia;
DROP TABLE IF EXISTS ciudades;
DROP TABLE IF EXISTS continentes;

CREATE TABLE IF NOT EXISTS continentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    imagen VARCHAR(255),
    descripcion TEXT,
    page_url VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS ciudades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    imagen VARCHAR(255),
    descripcion TEXT,
    page_url VARCHAR(100),
    continente_id INT,
    FOREIGN KEY (continente_id) REFERENCES continentes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS viajes1dia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    imagen VARCHAR(255),
    descripcion TEXT,
    precio VARCHAR(20),
    page_url VARCHAR(100),
    ciudad_id INT,
    FOREIGN KEY (ciudad_id) REFERENCES ciudades(id) ON DELETE SET NULL
);
