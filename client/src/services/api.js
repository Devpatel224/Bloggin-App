import axios from "axios";

const ADMIN_URL = 'http://localhost:3000/admin';
const axiosIntance = axios.create({baseURL:ADMIN_URL , withCredentials : true})

export const addCategory =async (category)=>{
    let res = await axiosIntance.post("/addCategory",category)
    return res.data;
}

export const getCategories = async ()=>{
    let res = await axiosIntance.get("/getCategories")
    return res.data;
}


export const addBlog = async (formData)=>{
    let res = await axiosIntance.post("/createblog",formData,{
        headers:{
            "Content-Type": "multipart/form-data",
        }
    });
    return res.data;
} 

export const getBlogs = async()=>{
    let res = await axiosIntance.get("/getBlogs")
    return res.data;
}

export const getBlogBySlug = async(slug)=>{
    let res = await axiosIntance.get(`/blog/${slug}`)
    return res.data;
}
