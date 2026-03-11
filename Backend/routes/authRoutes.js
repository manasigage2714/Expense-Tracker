const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { protect } = require("../middleware/authmiddleware");

// Public routes
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);

// Protected route
router.post("/getUser", protect, authController.getUserInfo);
router.get("/getUser", protect, authController.getUserInfo);
module.exports = router;