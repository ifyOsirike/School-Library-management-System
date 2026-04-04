require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());

// Import routes
const authorRoutes = require("./routes/authorsroute");
const bookRoutes = require("./routes/booksroute");
const studentRoutes = require("./routes/studentroute");
const attendantRoutes = require("./routes/attendantroute");

// Mount routes
app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);
app.use("/students", studentRoutes);
app.use("/attendants", attendantRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message });
});

const PORT = process.env.PORT || 3000;

// START SERVER ONLY AFTER DB CONNECTS
const startServer = async () => {
  try {
    await connectDB(); 

    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Server failed:", error.message);
    process.exit(1);
  }
};

startServer();