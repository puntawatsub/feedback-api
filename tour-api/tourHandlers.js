const Tour = require("./tourLib");

const getAllTours = (req, res) => {
  res.status(200).json(Tour.getAll());
};

const createTour = (req, res) => {
  const body = req.body;
  const response = Tour.addOne(body.name, body.info, body.image, body.price);
  if (response === false) res.status(400).json({ message: "Request invalid" });
  else res.status(201).json(response);
};

const getTourById = (req, res) => {
  if (req.params.id === undefined) {
    res.status(400).json({ message: "Request invalid" });
  }
  const response = Tour.findById(req.params.id);
  if (response) res.status(200).json(response);
  else res.status(404).json({ message: "request not found" });
};

const updateTour = (req, res) => {
  if (req.params.id === undefined) {
    res.status(400).json({ message: "Request invalid" });
  }
  if (req.body === undefined) {
    res.status(400).json({ message: "Request invalid" });
  }
  const response = Tour.updateById(req.params.id, req.body);
  if (response) res.status(200).json(response);
  else res.status(404).json({ message: "tour not found" });
};

const deleteTour = (req, res) => {
  if (req.params.id === undefined) {
    res.status(400).json({ message: "Request invalid" });
  }
  const response = Tour.deleteById(req.params.id);
  if (response) res.status(204).json({ message: "Delete successful" });
  else res.status(404).json({ message: "tour not found" });
};

module.exports = {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
};
