import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router";

function BlogCard({ blog  }) {
    const navigate = useNavigate()

    const handleclick = ()=>{
        console.log("click");
        navigate(`blog/${blog.slug}`)
    }


  return (
    <div className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition hover:border-purple-500/40">
     
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="h-48 w-full object-cover transition group-hover:scale-105"
      />

     
      <div className="p-4 space-y-3">
        <Badge className="bg-purple-500/10 text-purple-400">
          {blog.category?.category}
        </Badge>

        <h2  onClick={handleclick} className="text-lg font-semibold leading-snug cursor-pointer text-white group-hover:text-purple-400">
          {blog.title}
        </h2>

        <p className="text-sm text-zinc-400 line-clamp-2">
          {blog.description}
        </p>

        <p className="text-xs text-zinc-500">
          {new Date(blog.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

export default BlogCard;
