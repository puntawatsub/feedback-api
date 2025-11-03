const express = require("express");
const app = express();

const {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
} = require("./tourHandlers");

// Middleware to parse JSON
app.use(express.json());

// ROUTES

// GET /tours
app.get("/tours", getAllTours);

// POST /tours
app.post("/tours", createTour);

// GET /tours/:id
app.get("/tours/:id", getTourById);

// PUT /tours/:id
app.put("/tours/:id", updateTour);

// DELETE /tours/:id
app.delete("/tours/:id", deleteTour);

const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
