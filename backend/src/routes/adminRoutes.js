const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  getAllUsersData,
  getSingleUserDetails,
} = require("../controllers/adminController");

router.get("/users", protect, adminOnly, getAllUsersData);
router.get("/users/:id", protect, adminOnly, getSingleUserDetails);

module.exports = router;
