import { useState, useEffect } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "../data/blogPosts";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = ["Highlight", "Web", "Content", "Cat", "Inspiration", "General"];
const localOnly = ["Web", "Content"];
const localTitles = new Set(blogPosts.map((post) => post.title));

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function ArticleSection({ onSelect }) {
  const [category, setCategory] = useState("Highlight");
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    if (localOnly.includes(category)) return;
    let ignore = false;

    async function fetchPosts() {
      setIsLoading(true);
      try {
        const { data } = await axios.get("https://blog-post-project-api.vercel.app/posts", {
          params: { page, limit: 6, category: category === "Highlight" ? undefined : category },
        });
        if (ignore) return;
        setPosts((prev) => (page === 1 ? data.posts : [...prev, ...data.posts]));
        setHasMore(data.currentPage < data.totalPages);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchPosts();
    return () => { ignore = true; };
  }, [category, page]);

  function changeCategory(name) {
    if (name === category) return;
    setCategory(name);
    setPosts([]);
    setPage(1);
    setVisibleCount(2);
    setHasMore(true);
  
  }

  const myPosts = blogPosts
    .filter((post) => category === "Highlight" || post.category === category)
    .map((post) => ({ ...post, key: `local-${post.id}` }));

    const serverPosts = posts
    .filter((post) => !localTitles.has(post.title))
    .map((post) => ({ ...post, key: `server-${post.id}`, date: formatDate(post.date) }));

  const shownPosts = [...myPosts, ...serverPosts].filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );
  const canFetch = !localOnly.includes(category) && hasMore;

  function showMore() {
    const nextCount = visibleCount + 6;
    setVisibleCount(nextCount);
    if (nextCount > shownPosts.length && canFetch) {
      setPage((p) => p + 1); // ข้อมูลในมือไม่พอ จึงโหลดจาก Server
    }
  }

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10">
      <h2 className="mb-6 text-2xl font-semibold">Latest articles</h2>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-[#efeeeb] p-4 md:flex-row-reverse md:items-center md:justify-between">
        <div className="relative md:w-80">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" className="h-12 bg-white pr-10" />
          <Search size={20} className="absolute right-3 top-3.5 text-[#75716b]" />
        </div>

        <div className="w-full md:hidden">
          <p className="mb-1 text-[#75716b]">Category</p>
          <Select value={category} onValueChange={changeCategory}>
            <SelectTrigger className="h-12! w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {categories.map((name) => (
                <SelectItem key={name} value={name}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="hidden space-x-2 md:flex">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => changeCategory(name)}
              disabled={category === name}
              className={`rounded-sm px-4 py-3 text-sm font-medium text-muted-foreground ${
                category === name ? "bg-[#DAD6D1]" : "cursor-pointer hover:bg-[#F9F8F6]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-5">
      {shownPosts.slice(0, visibleCount).map((post) => (
          <BlogCard
            key={post.key}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author="Sorawit Mahamadaree"
            date={post.date}
            onClick={() => onSelect(post)}
          />
        ))}
      </div>

      <div className="mt-16 text-center">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          (visibleCount < shownPosts.length || canFetch) && (
            <button onClick={showMore} className="cursor-pointer font-medium underline">
              View more
            </button>
          )
        )}
      </div>
    </section>
  );
}

export default ArticleSection;