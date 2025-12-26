import React from "react";
import { useGetBlogs } from "@/services/query";
import { Separator } from "@/components/ui/separator";

function Blogs() {
  const { data, isLoading } = useGetBlogs();

  if (isLoading) {
    return <p className="text-white">Loading blogs...</p>;
  }

  return (
    <div className="bg-black p-6 text-white">
      <div className="mx-auto max-w-6xl rounded-xl border border-zinc-800 bg-zinc-950 p-6">
        <h1 className="text-2xl font-semibold">Blogs</h1>
        <p className="text-sm text-zinc-400">
          Manage published blogs
        </p>

        <Separator className="my-6 bg-zinc-800" />

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-left text-sm text-zinc-400">
                <th className="py-3 px-3">Thumbnail</th>
                <th className="py-3 px-3">Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {data?.blogs?.map((blog) => (
                <tr
                  key={blog._id}
                  className="border-b border-zinc-800 hover:bg-zinc-900 transition"
                >
                  
                  <td className="py-3 px-3">
                    <img
                      src={blog.thumbnail}
                      alt={blog.title}
                      className="h-14 w-20 rounded-md object-cover border border-zinc-800"
                    />
                  </td>

                 
                  <td className="py-3 px-3">
                    <p className="font-medium">{blog.title}</p>
                    <p className="text-xs text-zinc-400">
                      /{blog.slug}
                    </p>
                  </td>

                  
                  <td className="py-3 px-3">
                    <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
                      {blog.category?.category}
                    </span>
                  </td>

                 
                  <td className="py-3 px-3 text-sm text-zinc-400">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}

              {!data?.blogs?.length && (
                <tr>
                  <td
                    colSpan={4}
                    className="py-6 text-center text-zinc-500"
                  >
                    No blogs found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
