// app.js
const express = require("express");
const app = express();

const {
  getAllFeedbacks,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
} = require("./feedbackHandlers");

// Middleware to parse JSON
app.use(express.json());

// Routes
app.get("/feedback", getAllFeedbacks);
app.post("/feedback", createFeedback);
app.get("/feedback/:feedbackId", getFeedbackById);
app.put("/feedback/:feedbackId", updateFeedback);
app.delete("/feedback/:feedbackId", deleteFeedback);

const port = 4000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
