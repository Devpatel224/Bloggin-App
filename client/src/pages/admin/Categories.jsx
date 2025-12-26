import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { useAddCategory } from "@/services/mutation";
import { useGetCategories } from "@/services/query";

function Categories() {
 
  const [newCategory, setNewCategory] = useState("");
  const { mutate } = useAddCategory();
  const { data , isPending } = useGetCategories();

  

  const addCategory = () => {
    if (!newCategory.trim()) return;

    mutate(
      {
        category: newCategory,
      },
      {
        onSuccess: () => {
          setNewCategory("");
        },
      }
    );
  };

  if(isPending){
    return (
        <div className="bg-black min-h-screen text-white flex items-center mt-20">Loading Data..</div>
    )
  }

  return (
    <div className=" bg-black p-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Categories</h1>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>

          <DialogContent className="bg-zinc-950 text-white border border-zinc-800">
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
            </DialogHeader>

            <Input
              placeholder="Category name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="bg-zinc-900 border-zinc-800"
            />

            <DialogFooter>
              <Button
                onClick={addCategory}
                className="bg-green-600 hover:bg-green-700"
              >
                Add
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.categories?.map((item) => (
          <div
            key={item._id}
            className="rounded-xl bg-white/78 p-5 text-black shadow-md transition hover:shadow-lg hover:bg-white"
          >
            <p className="text-lg font-medium">{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
