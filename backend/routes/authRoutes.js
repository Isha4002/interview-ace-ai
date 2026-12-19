
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  updateDSAProgress,
  changePassword,
} = require("../controller/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);
router.put("/dsa", protect, updateDSAProgress);

// Change password
router.put("/change-password", protect, changePassword);

module.exports = router;
