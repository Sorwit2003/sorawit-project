import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ArticleDetail from "../components/ArticleDetail";
import { blogPosts } from "../data/blogPosts";
import NotFoundPage from "./NotFoundPage";

function ViewPostPage() {
  const { postId } = useParams(); // อ่านเลขบทความจาก URL
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchPost() {
      window.scrollTo(0, 0);
      setIsLoading(true);
      setPost(null);

      try {
        if (postId.startsWith("my-")) {
          // บทความของคุณ อ่านจากไฟล์
          const mine = blogPosts.find((p) => `my-${p.id}` === postId);
          if (!ignore) setPost(mine ?? null);
        } else {
          const { data } = await axios.get(
            `https://blog-post-project-api.vercel.app/posts/${postId}`
          );
          const date = new Date(data.date).toLocaleDateString("en-GB", {
            day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
          });
          if (!ignore) setPost({ ...data, date });
        }
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchPost();
    return () => { ignore = true; };
  }, [postId]);

  if (isLoading) return <p className="py-20 text-center">Loading...</p>;
  if (!post) return <NotFoundPage />;
  return <ArticleDetail post={post} />;
}

export default ViewPostPage;