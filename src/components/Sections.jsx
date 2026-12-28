import { useState } from "react";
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
import { Bell, User, KeyRound, LogOut, ChevronDown } from "lucide-react";
import Avatar from "./Avatar";
const notifications = [
  { id: 1, text: "Thompson P. published a new article.", time: "2 hours ago" },
  { id: 2, text: "Jacob Lash commented on an article you commented on.", time: "12 September 2024" },
];

export function NavBar() {
  const navigate = useNavigate();
  useLocation(); // ให้ Navbar อัปเดตเมื่อเปลี่ยนหน้า
  const user = getUser();
  const [unread, setUnread] = useState(true);
  const go = (path) => () => navigate(path);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="border-b border-[#dad6d1]">
      <nav className="flex h-14 items-center justify-between px-6 md:h-20 md:px-28">
        <Link to="/" className="text-2xl font-semibold">hh<span className="text-[#12b279]">.</span></Link>

        {user ? (
          <div className="flex items-center gap-4">
            <DropdownMenu onOpenChange={() => setUnread(false)}>
              <DropdownMenuTrigger className="relative cursor-pointer" aria-label="การแจ้งเตือน">
                <Bell size={22} />
                {unread && <span className="absolute right-0 top-0 size-2 rounded-full bg-red-500" />}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                {notifications.map((n) => (
                  <DropdownMenuItem key={n.id} className="flex-col items-start">
                    <span>{n.text}</span>
                    <span className="text-xs text-orange-500">{n.time}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2" aria-label="เมนูผู้ใช้">
                <Avatar src={user.avatar} />
                <span className="hidden md:inline">{user.name}</span>
                <ChevronDown size={16} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem onClick={go("/profile")}><User /> Profile</DropdownMenuItem>
                <DropdownMenuItem onClick={go("/reset-password")}><KeyRound /> Reset password</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}><LogOut /> Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <>
            <div className="hidden gap-2 md:flex">
              <button onClick={go("/login")} className="cursor-pointer rounded-full border border-[#75716b] bg-white px-7 py-3">Log in</button>
              <button onClick={go("/signup")} className="cursor-pointer rounded-full bg-[#26231e] px-7 py-3 text-white">Sign up</button>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger className="md:hidden" aria-label="เมนู"><Menu size={24} /></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={go("/login")}>Log in</DropdownMenuItem>
                <DropdownMenuItem onClick={go("/signup")}>Sign up</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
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