import { Search } from "lucide-react";
import { useState } from "react";
import BlogCard from "./BlogCard";
import { blogPosts } from "../data/blogPosts";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = ["Highlight", "Web", "Content", "Cat", "Inspiration", "General"];

function ArticleSection({ onSelect }) {
    const [category, setCategory] = useState("Highlight");
    const [search, setSearch] = useState("");
  
    const filteredPosts = blogPosts.filter(
      (post) =>
        (category === "Highlight" || post.category === category) &&
        post.title.toLowerCase().includes(search.toLowerCase())
        
    );
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10">
      <h2 className="mb-6 text-2xl font-semibold">Latest articles</h2>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-[#efeeeb] p-4 md:flex-row-reverse md:items-center md:justify-between">
    <div className="relative md:w-80">
    <Input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search"
      className="h-11 bg-white pr-10"
    />
    <Search size={20} className="absolute right-3 top-3 text-[#75716b]" />
    </div>

    {/* มือถือ */}
    <div className="md:hidden w-full">
        <p className="mb-1 text-[#75716b]">Category</p>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full h-12! py-3 bg-white rounded-sm text-muted-foreground">
          <SelectValue placeholder="Select category" />
          </SelectTrigger>

          <SelectContent>
            {categories.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
    </div>

    {/* Desktop */}
    <div className="hidden md:flex space-x-2">
      {categories.map((name) => (
        <button
          key={name}
          onClick={() => setCategory(name)}
          disabled={category === name}
          className={`px-4 py-3 rounded-sm text-sm font-medium text-muted-foreground transition-colors ${
            category === name ? "bg-[#DAD6D1]" : "cursor-pointer hover:bg-[#F9F8F6]"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
</div>

      <div className="grid gap-10 md:grid-cols-2 md:gap-5">
        {filteredPosts.map((post) => (
          <BlogCard
            onClick={() => onSelect(post)}
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            date={post.date}
          />
        ))}
      </div>

      <button className="mx-auto mt-16 block font-medium underline">View more</button>
    </section>
  );
}

export default ArticleSection;