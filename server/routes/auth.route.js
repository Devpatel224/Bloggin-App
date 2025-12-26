const express = require("express");
const {Login, checkAuth, logout} = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();


router.post("/login",Login)
router.post("/logout",authMiddleware,logout)
router.get("/check-auth",authMiddleware,checkAuth)


module.exports = router