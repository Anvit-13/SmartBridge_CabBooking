const Booking = require("../models/MyBookingSchema");
const Car = require("../models/CarSchema");

// @desc Book a Ride
exports.bookRide = async (req, res) => {
  try {
    const { user, car, pickupLocation, dropLocation, rideDate, totalPrice } =
      req.body;

    // Check if car exists
    const selectedCar = await Car.findById(car);
    if (!selectedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    // Create booking
    const newBooking = await Booking.create({
      user,
      car,
      pickupLocation,
      dropLocation,
      rideDate,
      totalPrice,
    });

    res.status(201).json({
      message: "Ride booked successfully",
      booking: newBooking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get All Bookings (Admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("car", "name model numberPlate");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get Bookings of a Specific User
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate("car", "name model numberPlate");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};