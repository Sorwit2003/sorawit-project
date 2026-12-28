import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { getArticles, getCategories, save } from "./store";
import { Page, Confirm, dark, input } from "./ui";

export function CategoryList() {
  const [items, setItems] = useState(getCategories);
  const [search, setSearch] = useState("");
  const [target, setTarget] = useState(null); // หมวดที่กำลังจะลบ

  const shown = items.filter((c) => c.toLowerCase().includes(search.toLowerCase()));

  function remove() {
    setTarget(null);
    if (getArticles().some((a) => a.category === target)) {
      toast.error("ลบไม่ได้ ยังมีบทความใช้หมวดนี้อยู่");
      return;
    }
    const next = items.filter((c) => c !== target);
    save("categories", next);
    setItems(next);
    toast.success("Deleted category");
  }

  return (
    <Page
      title="Category management"
      actions={
        <Link to="new" className={`${dark} flex items-center gap-2`}>
          <Plus size={18} /> Create category
        </Link>
      }
    >
      <input className={`${input} mb-4`} placeholder="Search..." value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <ul className="rounded-lg border border-[#dad6d1]">
        {shown.map((c) => (
          <li key={c} className="flex items-center gap-4 border-b border-[#dad6d1] p-4 even:bg-[#efeeeb]">
            <span className="mr-auto">{c}</span>
            <Link to={encodeURIComponent(c)} aria-label="Edit"><Pencil size={16} /></Link>
            <button aria-label="Delete" className="cursor-pointer" onClick={() => setTarget(c)}>
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>

      <Confirm open={target !== null} title="Delete category" text="Do you want to delete this category?"
        action="Delete" onConfirm={remove} onClose={() => setTarget(null)} />
    </Page>
  );
}