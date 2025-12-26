import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { ImBlog } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { logoutAdmin } from "@/redux/auth";
import { toast } from "sonner";

const menuItems = [
  { name: "All Blogs", icon: LayoutDashboard, path: "/admin" },
  { name: "Add New Blog", icon: ImBlog, path: "/admin/blog" },
  { name: "Categories", icon: FileText, path: "/admin/categories" },
];

export default function AdminSidebar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await dispatch(logoutAdmin()).unwrap();
      toast.success("Logged out!", {
        className:
          "bg-zinc-950 text-white border border-purple-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#a855f7",
          secondary: "#09090b",
        },
      });

      navigate("/admin/login");
    } catch (error) {
      toast.error("Something went wrong", {
        className:
          "bg-zinc-950 text-white border border-red-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
        iconTheme: {
          primary: "#ef4444",
          secondary: "#09090b",
        },
      });
    }
  };

  return (
    <div className="flex h-full flex-col bg-black text-white">
      <div className="flex items-center gap-3 px-6 py-5">
        <Avatar>
          <AvatarFallback className="bg-zinc-800">
            {user?.name?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div>
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-zinc-400">{user?.role}</p>
        </div>
      </div>

      <Separator className="bg-zinc-800" />

      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-4 py-2 text-sm transition
              ${                
                isActive
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <Separator className="bg-zinc-800" />

      <div className="p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-zinc-400 hover:bg-zinc-900 hover:text-white"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
