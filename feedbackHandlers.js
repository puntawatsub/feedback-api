// feedbackHandlers.js
const Feedback = require("./feedbackLib");

// GET /feedback
const getAllFeedbacks = (req, res) => {
  const all = Feedback.getAll();
  res.status(200).json(all);
};

// POST /feedback
const createFeedback = (req, res) => {
  const { sender, message, rating } = req.body || {};
  const created = Feedback.addOne(sender, message, Number(rating));
  if (created.error) {
    return res.status(400).json({ error: created.error });
  }
  res.status(201).json(created);
};

// GET /feedback/:feedbackId
const getFeedbackById = (req, res) => {
  const { feedbackId } = req.params;
  const item = Feedback.findById(feedbackId);
  if (!item) return res.status(404).json({ error: "Feedback not found" });
  res.status(200).json(item);
};

// PUT /feedback/:feedbackId
const updateFeedback = (req, res) => {
  const { feedbackId } = req.params;
  const updates = req.body || {};
  if (
    updates.rating !== undefined &&
    typeof Number(updates.rating) !== "number"
  ) {
    return res.status(400).json({ error: "rating must be a number" });
  }
  if (updates.rating !== undefined) updates.rating = Number(updates.rating);

  const updated = Feedback.updateById(feedbackId, updates);
  if (!updated) return res.status(404).json({ error: "Feedback not found" });
  res.status(200).json(updated);
};

// DELETE /feedback/:feedbackId
const deleteFeedback = (req, res) => {
  const { feedbackId } = req.params;
  const ok = Feedback.deleteById(feedbackId);
  if (!ok) return res.status(404).json({ error: "Feedback not found" });
  // 204 No Content is common; but sending a tiny JSON is also fine.
  res.status(204).send(); // no body
};

module.exports = {
  getAllFeedbacks,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
