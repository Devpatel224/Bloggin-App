import { useQuery }  from "@tanstack/react-query";
import { getBlogBySlug, getBlogs, getCategories } from "./api";

export function useGetCategories(){
    return (
        useQuery({
            queryKey : ['categories'],
            queryFn : getCategories,
            retry: false, 
        })
    )
}

export function useGetBlogs(){
    return (
        useQuery({
            queryKey : ['blogs'],
            queryFn : getBlogs,
        })
    )
}

export function useGetBlogBySlug(slug){
    return (
        useQuery({
            queryKey : ['blog',slug],
            queryFn : ()=>getBlogBySlug(slug)
        })
    )
}