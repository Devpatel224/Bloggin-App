import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useGetCategories } from "@/services/query";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { useAddBlog } from "@/services/mutation";

function AddBlog() {
  const { data } = useGetCategories();
  const { mutate, isPending } = useAddBlog();
  const [editorKey, setEditorKey] = useState(0);


  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    description: "",
    content: "",
    thumbnail: null,
    featuredImage: null,
  });

  const [preview, setPreview] = useState({
    thumbnail: null,
    featuredImage: null,
  });

  useEffect(() => {
    if (form.title) {
      setForm((prev) => ({
        ...prev,
        slug: form.title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, ""),
      }));
    }
  }, [form.title]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (!file) return;

    setForm((prev) => ({
      ...prev,
      [name]: file,
    }));

    setPreview((prev) => ({
      ...prev,
      [name]: URL.createObjectURL(file),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, val]) => {
      formData.append(key, val);
    });

    console.log("formData ready", [...formData.entries()]);

    mutate(formData, {
      onSuccess: () => {
        setForm({
          title: "",
          slug: "",
          category: "",
          description: "",
          content: "",
          thumbnail: null,
          featuredImage: null,
        });

        setPreview({
    thumbnail: null,
    featuredImage: null,
  });
  setEditorKey((prev) => prev + 1);
      },
    });
  };

  return (
    <div className=" bg-black p-6 text-white">
      <div className="mx-auto max-w-4xl rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-lg">
        <h1 className="text-2xl font-semibold">Add New Blog</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Create and publish a new blog post
        </p>

        <Separator className="my-6 bg-zinc-800" />

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            name="title"
            placeholder="Blog Title"
            value={form.title}
            onChange={handleChange}
            className="bg-zinc-900 border-zinc-800  focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
          />

          <Select
            onValueChange={(value) => setForm({ ...form, category: value })}
          >
            <SelectTrigger className="bg-zinc-900 border-zinc-800">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
              {data?.categories?.map((item) => (
                <SelectItem
                  value={item._id}
                  className="hover:bg-white/75 hover:text-black"
                >
                  {item.category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Textarea
            name="description"
            placeholder="Short description"
            value={form.description}
            onChange={handleChange}
            className="bg-zinc-900 border-zinc-800 min-h-[90px] focus-visible:ring-0
    focus-visible:ring-offset-0
    focus:outline-none"
          />
          <div className="space-y-2">
            <RichTextEditor
              key={editorKey}
              value={form.content}
              onChange={(html) =>
                setForm((prev) => ({ ...prev, content: html }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Thumbnail Image</label>

              <Input
                type="file"
                name="thumbnail"
                accept="image/*"
                onChange={handleImageChange}
                className="bg-zinc-900 border-zinc-800 cursor-pointer
      focus-visible:ring-0 focus-visible:ring-offset-0"
              />

              {preview.thumbnail && (
                <img
                  src={preview.thumbnail}
                  alt="Thumbnail Preview"
                  className="h-32 w-full rounded-lg object-cover border border-zinc-800"
                />
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Featured Image</label>

              <Input
                type="file"
                name="featuredImage"
                accept="image/*"
                onChange={handleImageChange}
                className="bg-zinc-900 border-zinc-800 cursor-pointer
      focus-visible:ring-0 focus-visible:ring-offset-0"
              />

              {preview.featuredImage && (
                <img
                  src={preview.featuredImage}
                  alt="Featured Preview"
                  className="h-40 w-full rounded-lg object-cover border border-zinc-800"
                />
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              disabled={isPending}
              className="bg-green-600 hover:bg-green-700 text-white px-6"
            >
              {isPending ? "publishing..." : "Publish Blog"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;
