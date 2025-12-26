const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  description: String,
  content : String,
  thumbnail: String,
  featuredImage: String
},{
    timestamps : true
});


module.exports = mongoose.model("Blog",BlogSchema)