import { useState } from "react";
import profile from "../assets/profile.jpg";
import { Menu, Linkedin, Github, Mail } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function NavBar() {
  const login = "justify-center rounded-full border border-[#75716b] bg-white px-7 py-3 font-medium";
  const signup = "justify-center rounded-full bg-[#26231e] px-7 py-3 font-medium text-white";

  return (
    <header className="border-b border-[#dad6d1]">
      <nav className="flex h-12 items-center justify-between px-6 md:h-20 md:px-28">
        <a href="/" className="text-2xl font-semibold">
          hh<span className="text-[#12b279]">.</span>
        </a>

        <div className="hidden gap-2 md:flex">
          <button className={login}>Log in</button>
          <button className={signup}>Sign up</button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer md:hidden" aria-label="เมนู">
            <Menu size={24} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={12} className="flex w-screen flex-col gap-4 rounded-none bg-[#f9f8f6] px-6 py-8">
            <DropdownMenuItem className={`${login} focus:bg-[#efeeeb]`}>Log in</DropdownMenuItem>
            <DropdownMenuItem className={`${signup} focus:bg-[#43403b] focus:text-white`}>Sign up</DropdownMenuItem>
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