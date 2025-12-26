const express = require("express");
const { createNewBlog, getAllBlogs, getBlogBySlug } = require("../controllers/blog.controller");
const router = express.Router();
const upload = require("../middleware/multer");

router.post(
  "/createblog",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "featuredImage", maxCount: 1 },
  ]),
  createNewBlog
);

router.get("/getBlogs",getAllBlogs);

router.get("/blog/:slug",getBlogBySlug)

module.exports = router;
