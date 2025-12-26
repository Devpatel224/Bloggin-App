const express = require("express");
const { createNewCategory, getCategories } = require("../controllers/category.controller");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");


router.post("/addCategory", authMiddleware ,createNewCategory)
router.get("/getCategories",authMiddleware,getCategories)


module.exports = router