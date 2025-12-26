import { Button } from "@/components/ui/button";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-white">
          Dev<span className="text-purple-500">Blog</span>
        </h1>
      </div>
    </nav>
  );
}

export default Navbar;
