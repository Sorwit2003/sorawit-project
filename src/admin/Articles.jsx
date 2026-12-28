import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { getArticles, getCategories, save } from "./store";
import { Page, Confirm, dark, input } from "./ui";

export default function ArticleList() {
  const [items, setItems] = useState(getArticles);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [target, setTarget] = useState(null); // id ของบทความที่จะลบ

  const shown = items.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) &&
    (!status || a.status === status) &&
    (!category || a.category === category)
  );

  function remove() {
    const next = items.filter((a) => a.id !== target);
    save("articles", next);
    setItems(next);
    setTarget(null);
    toast.success("Deleted article");
  }

  return (
    <Page
      title="Article management"
      actions={
        <Link to="new" className={`${dark} flex items-center gap-2`}>
          <Plus size={18} /> Create article
        </Link>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <input className={`${input} mr-auto`} placeholder="Search..." value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select className={input} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All status</option>
          <option>Published</option>
          <option>Draft</option>
        </select>
        <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All category</option>
          {getCategories().map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#dad6d1]">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="text-[#75716b]">
            <tr><th className="p-4">Article title</th><th>Category</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {shown.map((a) => (
              <tr key={a.id} className="border-t border-[#dad6d1] even:bg-[#efeeeb]">
                <td className="p-4">{a.title}</td>
                <td>{a.category}</td>
                <td className={a.status === "Published" ? "text-[#12b279]" : ""}>• {a.status}</td>
                <td className="whitespace-nowrap pr-4">
                  <Link to={String(a.id)} aria-label="Edit" className="mr-4 inline-block"><Pencil size={16} /></Link>
                  <button aria-label="Delete" className="cursor-pointer" onClick={() => setTarget(a.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="p-4 text-center">ไม่พบบทความ</p>}
      </div>

      <Confirm open={target !== null} title="Delete article" text="Do you want to delete this article?"
        action="Delete" onConfirm={remove} onClose={() => setTarget(null)} />
    </Page>
  );
}
