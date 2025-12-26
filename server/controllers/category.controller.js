const Category = require("../models/Category");


exports.createNewCategory = async (req,res)=>{
    try{
        const {category} = req.body;

        if(!category){
            return res.status(401).json({
            message:"Enter Category",
        }) 
        }

        let exitedCategory = await Category.findOne({category});

        if(exitedCategory){
            return res.status(401).json({
                message : "Category Already Exits",
            })
        }

        let addedCategory = await Category.create({category})

        return res.status(200).json({
            message : "Category Successfuly Added",
            category : addedCategory
        })

    }catch(error){
        return res.status(500).json({
            message:"Internal Error",
            error : error.message
        })
    }
}

exports.getCategories = async (req,res)=>{
    try{

        const categories = await Category.find();

        return res.status(200).json({
            message : "Successful",
            categories
        })

    }catch(error){
        return res.status(500).json({
            message : "Internal Server Error",
            error : error.message
        })
    }
}

