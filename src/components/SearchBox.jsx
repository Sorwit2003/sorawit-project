import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { blogPosts } from "../data/blogPosts";

function SearchBox() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState({ keyword: "", posts: [] });
  const keyword = text.trim();

  useEffect(() => {
    if (!keyword) return;
    let ignore = false;

    // รอให้หยุดพิมพ์ 300ms ก่อนค่อยค้นหา
    const timer = setTimeout(async () => {
      const mine = blogPosts
        .filter((p) => ["Web", "Content"].includes(p.category))
        .filter((p) => `${p.title} ${p.description} ${p.content}`.toLowerCase().includes(keyword.toLowerCase()))
        .map((p) => ({ id: `my-${p.id}`, title: p.title }));
      let server = [];
      try {
        const { data } = await axios.get("https://blog-post-project-api.vercel.app/posts", {
          params: { keyword, limit: 6 },
        });
        server = data.posts;
      } catch (error) {
        console.error("Search error:", error);
      }
      if (!ignore) setResult({ keyword, posts: [...mine, ...server] });
    }, 300);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [keyword]);

  return (
    <div className="relative md:w-80" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <Input
        value={text}
        onChange={(e) => { setText(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Search"
        className="h-12 bg-white pr-10"
      />
      <Search size={20} className="absolute right-3 top-3.5 text-[#75716b]" />

      {open && keyword && (
        <div className="absolute z-20 mt-2 w-full rounded-lg bg-white p-1 shadow-lg">
          {result.keyword !== keyword ? (
            <p className="p-3 text-sm">Loading...</p>
          ) : result.posts.length === 0 ? (
            <p className="p-3 text-sm">ไม่พบบทความ</p>
          ) : (
            result.posts.map((post) => (
              <Link key={post.id} to={`/post/${post.id}`} className="block rounded-md p-3 text-sm hover:bg-[#efeeeb]">
                {post.title}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;