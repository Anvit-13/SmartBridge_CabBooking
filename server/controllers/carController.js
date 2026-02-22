const Car = require("../models/CarSchema");

// @desc Get All Cars
exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add New Car (Admin)
exports.addCar = async (req, res) => {
  try {
    const { name, model, numberPlate, pricePerKm } = req.body;

    const newCar = await Car.create({
      name,
      model,
      numberPlate,
      pricePerKm,
      image: req.file ? req.file.path : null,
    });

    res.status(201).json({
      message: "Car added successfully",
      car: newCar,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update Car Details
exports.updateCar = async (req, res) => {
  try {
    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({
      message: "Car updated successfully",
      car: updatedCar,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete Car
exports.deleteCar = async (req, res) => {
  try {
    const deletedCar = await Car.findByIdAndDelete(req.params.id);

    if (!deletedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};