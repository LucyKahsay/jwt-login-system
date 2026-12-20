const express = require("express");
const { register, login } = require("../controllers/authController");
const authenticate = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", authenticate, (req, res) => {
  return res.status(200).json({
    message: "You are authenticated",
    userId: req.user.userId
  });
});

module.exports = router;