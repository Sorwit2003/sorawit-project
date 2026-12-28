import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { getArticles, getCategories, save } from "./store";
import { Page, dark, input } from "./ui";

export default function CategoryForm() {
  const { name: oldName } = useParams(); // มีค่าเฉพาะตอนแก้ไข
  const [name, setName] = useState(oldName ?? "");
  const navigate = useNavigate();

  function handleSave() {
    const value = name.trim();
    const items = getCategories();

    if (!value) return toast.error("กรุณากรอกชื่อหมวดหมู่");
    if (items.some((c) => c !== oldName && c.toLowerCase() === value.toLowerCase())) {
      return toast.error("มีหมวดหมู่นี้แล้ว");
    }

    if (oldName) {
      save("categories", items.map((c) => (c === oldName ? value : c)));
      // เปลี่ยนชื่อหมวดในบทความด้วย
      save("articles", getArticles().map((a) => (a.category === oldName ? { ...a, category: value } : a)));
    } else {
      save("categories", [...items, value]);
    }

    toast.success(oldName ? "Saved category" : "Create category", {
      description: `Category has been successfully ${oldName ? "updated" : "created"}`,
    });
    navigate("/admin/categories");
  }

  return (
    <Page
      title={oldName ? "Edit category" : "Create category"}
      actions={<button className={dark} onClick={handleSave}>Save</button>}
    >
      <label className="block text-[#75716b]">
        Category name
        <input className={`${input} mt-1 block w-full max-w-sm`} placeholder="Category name"
          value={name} onChange={(e) => setName(e.target.value)} />
      </label>
    </Page>
  );
}
