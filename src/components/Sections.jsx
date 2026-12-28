import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, Linkedin, Github, Mail } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getUser, logout } from "../lib/auth";
import profile from "../assets/profile.jpg";

export function NavBar() {
  const navigate = useNavigate();
  useLocation(); // ให้ Navbar อัปเดตเมื่อเปลี่ยนหน้า
  const user = getUser();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const items = user
    ? [{ text: "Log out", action: handleLogout }]
    : [
        { text: "Log in", action: () => navigate("/login") },
        { text: "Sign up", action: () => navigate("/signup") },
      ];

  return (
    <header className="border-b border-[#dad6d1]">
      <nav className="flex h-12 items-center justify-between px-6 md:h-20 md:px-28">
        <Link to="/" className="text-2xl font-semibold">hh<span className="text-[#12b279]">.</span></Link>

        <div className="hidden items-center gap-2 md:flex">
          {user && <span className="mr-2">{user.name}</span>}
          {items.map((item) => (
            <button key={item.text} onClick={item.action} className="cursor-pointer rounded-full border border-[#75716b] bg-white px-7 py-3 font-medium last:bg-[#26231e] last:text-white">
              {item.text}
            </button>
          ))}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="md:hidden" aria-label="เมนู"><Menu size={24} /></DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {items.map((item) => (
              <DropdownMenuItem key={item.text} onClick={item.action}>{item.text}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}

const author = {
  name: "Sorawit Mahamadaree.",
  bio: "I am a Developer Student and Content Creator.",
  image: profile,
};

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-4 py-10 lg:flex-row lg:gap-14 lg:py-14">
      <div className="text-center lg:flex-1 lg:text-right">
        <h1 className="text-4xl font-semibold leading-tight lg:text-[52px]">
          Stay Sharp <br className="hidden lg:block" />
          Create Next
        </h1>
        <p className="mt-6 font-medium text-[#75716b]">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
        </p>
      </div>

      <img
        src={author.image}
        alt={author.name}
        className="aspect-[3/4] w-full rounded-2xl object-cover lg:w-[386px]"
      />

      <div className="w-full lg:flex-1">
        <p className="text-xs text-[#75716b]">-Author</p>
        <h2 className="text-2xl font-semibold text-[#43403b]">{author.name}</h2>
        <p className="mt-3 font-medium text-[#75716b]">{author.bio}</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-6 bg-[#efeeeb] px-6 py-10 md:flex-row md:justify-between md:px-28 md:py-14">
      <div className="flex items-center gap-4">
        <span>Get in touch</span>
        <Linkedin size={24} />
        <Github size={24} />
        <Mail size={24} />
      </div>
      <a href="/" className="font-medium underline">Home page</a>
    </footer>
  );
}