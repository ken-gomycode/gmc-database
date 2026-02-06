const mongoose = require("mongoose");
const mysql = require("mysql2/promise");

let pool;

async function connectMongoDB() {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("MongoDB connected");
}

async function connectMySQL() {
  pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
  });

  // Verify connection
  const connection = await pool.getConnection();
  console.log("MySQL connected");
  connection.release();

  // Auto-create products table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      category VARCHAR(255) DEFAULT NULL,
      inStock BOOLEAN DEFAULT TRUE,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

function getPool() {
  return pool;
}

module.exports = { connectMongoDB, connectMySQL, getPool };
