require("dotenv").config();

const express = require("express");
const { connectMongoDB, connectMySQL } = require("./config/db");
const noSQLRoutes = require("./routes/noSQLRoutes");
const sqlRoutes = require("./routes/sqlRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Mount routes
app.use("/api/mongo", noSQLRoutes);
app.use("/api/sql", sqlRoutes);

// Root — API documentation
app.get("/", (req, res) => {
  res.json({
    message: "GMC Databases — MongoDB & MySQL CRUD API",
    endpoints: {
      mongoDB: {
        "POST   /api/mongo/products": "Create a product",
        "GET    /api/mongo/products": "Get all products",
        "GET    /api/mongo/products/:id": "Get a product by ID",
        "PUT    /api/mongo/products/:id": "Update a product",
        "DELETE /api/mongo/products/:id": "Delete a product",
      },
      mySQL: {
        "POST   /api/sql/products": "Create a product",
        "GET    /api/sql/products": "Get all products",
        "GET    /api/sql/products/:id": "Get a product by ID",
        "PUT    /api/sql/products/:id": "Update a product",
        "DELETE /api/sql/products/:id": "Delete a product",
      },
    },
  });
});

// Connect to both databases, then start server
async function start() {
  try {
    await connectMongoDB();
    await connectMySQL();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();
