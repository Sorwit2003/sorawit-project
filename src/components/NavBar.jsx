import { useState } from "react";
import { Menu, X } from "lucide-react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const loginStyle = "rounded-full border border-[#75716b] bg-white px-7 py-3 font-medium";
  const signupStyle = "rounded-full bg-[#26231e] px-7 py-3 font-medium text-white";

  return (
    <header className="border-b border-[#dad6d1]">
      <nav className="flex h-12 items-center justify-between px-6 md:h-20 md:px-28">
        <a href="/" className="text-2xl font-semibold">
          hh<span className="text-[#12b279]">.</span>
        </a>

        <div className="hidden gap-2 md:flex">
          <button className={loginStyle}>Log in</button>
          <button className={signupStyle}>Sign up</button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label={isOpen ? "ปิดเมนู" : "เปิดเมนู"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="flex flex-col gap-4 border-t border-[#dad6d1] px-6 py-8 md:hidden">
          <button className={loginStyle}>Log in</button>
          <button className={signupStyle}>Sign up</button>
        </div>
      )}
    </header>
  );
}

export default NavBar;