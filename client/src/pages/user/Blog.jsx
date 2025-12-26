import React from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/user/Navbar";
import { useParams } from "react-router-dom";
import { useGetBlogBySlug } from "@/services/query";
import DOMPurify from "dompurify";

function Blog() {
  const { slug } = useParams();
  const { data, isLoading } = useGetBlogBySlug(slug);

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const blog = data.blog;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

   
      <div className="relative w-full h-[35vh] sm:h-[40vh] md:h-[50vh] mt-14">
        <img
          src={blog.featuredImage}
          alt={blog.title}
          className="h-full m-auto object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

     
      <article className="mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-10">
        
       
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge className="bg-purple-500/10 text-purple-400">
            {blog.category.category}
          </Badge>
          <span className="text-sm text-zinc-400">
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
          {blog.title}
        </h1>

        
        <p className="mt-4 text-base sm:text-lg text-zinc-400">
          {blog.description}
        </p>

        <Separator className="my-8 bg-zinc-800" />

        
        <div
          className="
            prose prose-invert max-w-none
            prose-p:text-zinc-300
            prose-p:leading-7
            prose-headings:text-white
            prose-h2:text-xl sm:prose-h2:text-2xl
            prose-a:text-purple-400
            prose-strong:text-white
            prose-ul:pl-5
            prose-li:marker:text-purple-400
          "
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(blog.content),
          }}
        />
      </article>
    </div>
  );
}

export default Blog;
