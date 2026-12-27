import { Search } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "../data/blogPosts";
import { useState } from "react";
import ko1 from "../assets/firsttravelwebsite.jpg";
import ko2 from "../assets/firstcontentcreator.jpg";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const myPosts = [
  
  { id: 101, 
    category: "Web",
    image: ko1,
    title: "First Travel Website Practice",
    description: "Designing a simple, clean travel website from scratch, and responsive styling.",
    date: "17 December 2026",
    author: "Sorawit Mahamadaree",
    content: `      I wanted to practice React with something fun, so I built a small travel website that helps people decide where to go next.

    The idea
    The home page shows a list of places, each with a photo, a short description and tags. Visitors can type in the search box or click a tag to find trips they like.
    
    What I learned
    I split the page into small components, such as the search bar and the trip list. This made the code easier to read and fix. I also learned how to use state so the results update while the user types.
    
    The challenge
    Making the layout look good on both large and small screens took some trial and error. Testing often and changing one thing at a time helped a lot.
    
    What's next
    I want to improve the mobile design, add a detail page for each place and make loading smoother. This is only my first version, and I am excited to keep building.`,
    
},
  { id: 102,
    category: "Content",
    image: ko2,
    title: "My Journey as a Beginner Content Creator", 
    description: "Exploring storytelling, basic editing, and social media strategy from ground up.",
    date: "15 December 2026",
    author: "Sorawit Mahamadaree",
    content: `      I started making short videos because I wanted to try something new. I had no studio and little experience, just my phone and a few ideas.

    Telling a story
        At first I simply recorded and posted. Then I learned that a good video needs a clear beginning, middle and end. The first few seconds matter most, because viewers decide quickly whether to keep watching.

    Basic editing
        I practiced cutting slow parts, adding captions and choosing music that fits the mood. Small changes made my videos much easier to watch.

    Social media strategy
        I began checking my analytics to see which videos people watched, liked and shared. This helped me decide what to try next.

    What I learned
        Consistency is more important than perfection. Every post teaches me something, and I am still learning one video at a time.`,

},
];

const allPosts = [...myPosts, ...blogPosts];
const categories = ["Highlight", "Web", "Content", "Cat", "Inspiration", "General"];

function ArticleSection({ onSelect }) {
    const [category, setCategory] = useState("Highlight");
    const [search, setSearch] = useState("");
  
    const filteredPosts = allPosts.filter(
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
    <div className="md:hidden">
      <p className="mb-1 text-[#75716b]">Category</p>
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="w-full bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {categories.map((name) => (
            <SelectItem key={name} value={name}>{name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

  {/* Desktop */}
  <div className="hidden gap-2 md:flex">
    {categories.map((name) => (
      <button
        key={name}
        onClick={() => setCategory(name)}
        className={`cursor-pointer rounded-lg px-4 py-2 ${category === name ? "bg-[#dad6d1]" : "text-[#75716b]"}`}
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