const express = require("express");
const router = express.Router();

const {
  getAllCars,
  addCar,
  updateCar,
  deleteCar,
} = require("../controllers/carController");

// Get all cars
router.get("/", getAllCars);

// Add new car (Admin)
router.post("/add", addCar);

// Update car
router.put("/update/:id", updateCar);

// Delete car
router.delete("/delete/:id", deleteCar);

module.exports = router;