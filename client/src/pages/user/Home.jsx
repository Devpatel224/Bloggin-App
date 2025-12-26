import Navbar from "@/components/user/Navbar";
import BlogCard from "@/components/user/BlogCard";
import { Separator } from "@/components/ui/separator";
import { useGetBlogs } from "@/services/query";


function Home() {
  const { data, isLoading } = useGetBlogs();
  

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      
      <section className="mx-auto max-w-7xl px-6 py-16 text-center">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Read. Learn. 
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          High quality blogs on Technology, Health, and Bussiness.
        </p>
      </section>

      <Separator className="bg-zinc-800" />

      
      <section className="mx-auto max-w-7xl px-6 py-12">
        {isLoading ? (
          <p className="text-center text-zinc-400">Loading blogs...</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data?.blogs?.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
