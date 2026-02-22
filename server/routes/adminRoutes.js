const express = require("express");
const router = express.Router();

const {
  adminLogin,
  getAllUsers,
  getAllCarsAdmin,
  deleteUser,
} = require("../controllers/adminController");

// Admin Login
router.post("/login", adminLogin);

// Get all users
router.get("/users", getAllUsers);

// Get all cars (admin view)
router.get("/cars", getAllCarsAdmin);

// Delete a user
router.delete("/delete-user/:id", deleteUser);

module.exports = router;