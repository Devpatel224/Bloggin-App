const Blog = require("../models/Blog");
const Category = require("../models/Category");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");


const uploadToCloudinary = (file, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

exports.createNewBlog = async (req, res) => {
  try {
    
    const {
      title,
      slug,
      category,
      description,
      content,
    } = req.body;

    if (!title || !slug || !category) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({ message: "Category not found" });
    }

    let thumbnailUrl = "";
    let featuredImageUrl = "";

    if (req.files?.thumbnail) {
      const thumbResult = await uploadToCloudinary(
        req.files.thumbnail[0],
        "blogs/thumbnails"
      );
      thumbnailUrl = thumbResult.secure_url;
    }

    if (req.files?.featuredImage) {
      const featuredResult = await uploadToCloudinary(
        req.files.featuredImage[0],
        "blogs/featured"
      );
      featuredImageUrl = featuredResult.secure_url;
    }

    const blog = await Blog.create({
      title,
      slug,
      category,
      description,
      content,
      thumbnail: thumbnailUrl,
      featuredImage: featuredImageUrl,
    });

    return res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



exports.getAllBlogs = async (req,res)=>{
  try{

    const blogs = await Blog.find().populate("category",'category').sort({ createdAt: -1 })

    res.status(200).json({
      message : "successful",
      blogs
    })

  }catch(error){
    return res.status(500).json({
      messsage : "Internal Server Error",
      error : error.message
    })
  }
}


exports.getBlogBySlug = async (req,res)=>{
  try{
    const { slug } = req.params;

    const blog = await Blog.findOne({slug}).populate('category','category')

    if(!blog){
      return res.status(401).json({
        message : "Blog Doesn't Exits"
      })
    }

    res.status(200).json({
      message : "Successful",
      blog
    })

  }catch(error){
    res.status(500).json({
      message : "Internal Server Error",
      error : error.messsage
    })
  }
}
