import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import AdminSidebar from "@/components/admin/AdminSidebar"
import { Outlet } from "react-router-dom"
import { useEffect, useRef } from "react"
import gsap from "gsap"


export default function AdminLayout() {
    const sidebarRef = useRef(null);

    useEffect(()=>{
        gsap.fromTo(sidebarRef.current,
            {
                 x: -260,
                opacity: 0,
            },{
                 x: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power3.out",
            }
        )
    })
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <aside className="hidden w-64 border-r border-zinc-800 md:block">
        <AdminSidebar />
      </aside>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            className="fixed left-4 top-4 z-50 md:hidden text-white"
          >
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="left"
          ref={sidebarRef}
          className="w-64 p-0 bg-black transition-all duration-300 ease-out delay-75"  
        >
          <AdminSidebar />
        </SheetContent>
      </Sheet>

      <main className="flex-1 p-6 text-white">
        <Outlet />
      </main>
    </div>
  );
}
