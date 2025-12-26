import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, User } from "lucide-react";
import { loginAdmin } from "@/redux/auth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export default function Login() {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    dispatch(loginAdmin(formData)).then((res) => {
      if (res?.meta?.requestStatus === "fulfilled") {
        toast.success("Logged in!", {
          className:
            "bg-zinc-950 text-white border border-purple-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
          iconTheme: {
            primary: "#a855f7", 
            secondary: "#09090b",
          },
        });

        setIsLoading(false);
        navigate("/admin");
      } else {
        
        toast.error("Something went wrong", {
  className:
    "bg-zinc-950 text-white border border-red-500/40 rounded-xl shadow-xl px-4 py-3 flex items-center gap-2",
  iconTheme: {
    primary: "#ef4444", 
    secondary: "#09090b",
  },
})
        setIsLoading(false);
      }
    });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-black px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(120,119,198,0.15),transparent_40%)]" />

      <Card className="relative w-full max-w-md border-zinc-800 bg-zinc-900/70 backdrop-blur-xl shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-semibold tracking-tight text-white">
            Admin Login
          </CardTitle>
          <p className="text-sm text-zinc-400">
            Welcome back, please login to your account
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-zinc-300">Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <Input
                  name="name"
                  placeholder="Your Name"
                  className="pl-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 focus:ring-1 focus:ring-indigo-500/40"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <Input
                  type="email"
                  name="email"
                  placeholder="admin@example.com"
                  className="pl-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 focus:ring-2 focus:ring-indigo-500/40"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="pl-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 focus:ring-2 focus:ring-indigo-500/40"
                  onChange={handleChange}
                />
              </div>
            </div>
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-500 transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>

            <Separator className="bg-zinc-800" />

            <p className="text-center text-sm text-zinc-400">
              Protected Admin Access Only
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
