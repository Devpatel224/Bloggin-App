import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBlog, addCategory } from "./api";
import toast from "react-hot-toast";

export function useAddCategory() {

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      toast.success("Category Added", {
        className:
          "bg-zinc-950 text-white border border-purple-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#a855f7",
          secondary: "#09090b",
        },
      });
      queryClient.invalidateQueries(["categories"])
    },

    onError: (error) => {
      toast.error( `${error?.response?.data?.message} || "Failed to add category"`, {
        className:
          "bg-zinc-950 text-white border border-red-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#ef4444",
          secondary: "#09090b",
        },
      });
    },
  });
}


export function useAddBlog(){
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn : addBlog,
     onSuccess: () => {
      toast.success("Blog Added", {
        className:
          "bg-zinc-950 text-white border border-purple-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#a855f7",
          secondary: "#09090b",
        },
      });
      queryClient.invalidateQueries(['blogs'])
    },

     onError: (error) => {
      toast.error( `${error?.response?.data?.message} || "Failed to add Blog"`, {
        className:
          "bg-zinc-950 text-white border border-red-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#ef4444",
          secondary: "#09090b",
        },
      });
    },
  })
}