import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { getArticles, getCategories, getAdmin, save } from "./store";
import { Page, Confirm, dark, light, input, shrink } from "./ui";

const blank = { image: "", category: "", title: "", description: "", content: "" };

export default function ArticleForm() {
  const { id } = useParams(); // มีค่าเฉพาะตอนแก้ไข
  const navigate = useNavigate();
  const old = getArticles().find((a) => String(a.id) === id);
  const [form, setForm] = useState(old ?? blank);
  const [asking, setAsking] = useState(false);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  if (id && !old) return <Page title="ไม่พบบทความ" />;

  function store(list, title, description) {
    try {
      save("articles", list);
      toast.success(title, { description });
      navigate("/admin/articles");
    } catch {
      toast.error("พื้นที่เก็บข้อมูลเต็ม ลองใช้รูปที่เล็กลง");
    }
  }

  function submit(status) {
    const needed = status === "Draft" ? ["title"] : Object.keys(blank);
    if (needed.some((key) => !String(form[key] ?? "").trim())) {
      return toast.error(status === "Draft" ? "กรุณากรอก Title" : "กรุณากรอกข้อมูลและใส่รูปให้ครบ");
    }
    const article = {
      ...form,
      status,
      id: old?.id ?? Date.now(),
      author: old?.author ?? getAdmin().name,
      date: old?.date ?? new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    };
    const list = old
      ? getArticles().map((a) => (a.id === old.id ? article : a))
      : [article, ...getArticles()];
    const verb = old ? "Saved article" : "Create article";
    if (status === "Draft") store(list, `${verb} and saved as draft`, "You can publish article later");
    else store(list, `${verb} and published`, "Your article has been successfully published");
  }

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      set("image", await shrink(file, 800));
    } catch {
      toast.error("กรุณาเลือกไฟล์รูป");
    }
  }

  const box = `${input} mt-1 block w-full text-[#26231e]`;
  const bind = (key) => ({ value: form[key] ?? "", onChange: (e) => set(key, e.target.value), className: box });

  return (
    <Page
      title={old ? "Edit article" : "Create article"}
      actions={<>
        <button className={light} onClick={() => submit("Draft")}>Save as draft</button>
        <button className={dark} onClick={() => submit("Published")}>{old ? "Save" : "Save and publish"}</button>
      </>}
    >
      <div className="max-w-2xl space-y-5 text-[#75716b]">
        <div className="flex flex-wrap items-end gap-4">
          {form.image
            ? <img src={form.image} alt="thumbnail" className="h-48 w-80 rounded-lg object-cover" />
            : <div className="h-48 w-80 rounded-lg border border-dashed border-[#dad6d1] bg-[#efeeeb]" />}
          <label className={light}>
            Upload thumbnail image
            <input type="file" accept="image/*" className="sr-only" onChange={upload} />
          </label>
        </div>
        <label className="block">Category
          <select {...bind("category")}>
            <option value="">Select category</option>
            {getCategories().map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="block">Author name
          <input className={box} disabled value={old?.author ?? getAdmin().name} />
        </label>
        <label className="block">Title
          <input {...bind("title")} />
        </label>
        <label className="block">Introduction (max 120 letters)
          <textarea {...bind("description")} rows={3} maxLength={120} />
        </label>
        <label className="block">Content
          <textarea {...bind("content")} rows={14} />
        </label>
        {old && <button className="cursor-pointer underline" onClick={() => setAsking(true)}>Delete article</button>}
      </div>

      <Confirm open={asking} title="Delete article" text="Do you want to delete this article?" action="Delete"
        onClose={() => setAsking(false)}
        onConfirm={() => store(getArticles().filter((a) => a.id !== old.id), "Deleted article")} />
    </Page>
  );
}
