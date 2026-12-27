import profile from "../assets/profile.jpg";
import ArticleActions from "./ArticleActions";
import ReactMarkdown from "react-markdown";

function ArticleDetail({ post }) {
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10">
      <img src={post.image} alt={post.title} className="h-64 w-full rounded-2xl object-cover md:h-[580px]" />

      <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
        <article className="lg:flex-1">
          <div className="flex items-center gap-4 text-sm">
            <span className="rounded-full bg-[#d7f2e9] px-3 py-1 text-[#12b279]">{post.category}</span>
            <span className="text-[#75716b]">{post.date}</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold md:text-4xl">{post.title}</h1>
          {post.category === "Web" || post.category === "Content" ? (
            <p className="mt-6 whitespace-pre-wrap text-[#43403b]">{post.content}</p>
          ) : (
          <div className="markdown mt-6">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
          )}

          <ArticleActions />
        </article>

        <aside className="rounded-2xl bg-[#efeeeb] p-6 lg:sticky lg:top-6 lg:w-72">
          <div className="flex items-center gap-3 border-b border-[#dad6d1] pb-4">
            <img src={profile} alt="" className="size-11 rounded-full object-cover" />
            <div>
              <p className="text-xs text-[#75716b]">Author</p>
              <p className="text-xl font-semibold">Sorawit Mahamadaree</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default ArticleDetail;