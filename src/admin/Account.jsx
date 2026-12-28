import { useState } from "react";
import { Link } from "react-router-dom";
import { User } from "lucide-react";
import { toast } from "sonner";
import AuthField from "../components/AuthField";
import { getAdmin, save } from "./store";
import { Page, Confirm, dark, light, input, shrink } from "./ui";

export function Profile() {
  const [form, setForm] = useState(getAdmin);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const field = (key, label) => (
    <AuthField label={label} value={form[key]} onChange={(e) => set(key, e.target.value)} />
  );

  function handleSave() {
    if (!form.name.trim() || !form.username.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      return toast.error("กรอกข้อมูลให้ครบ และใช้อีเมลที่ถูกต้อง");
    }
    try {
      save("account", form);
      toast.success("Saved profile", { description: "Your profile has been successfully updated" });
    } catch {
      toast.error("พื้นที่เก็บข้อมูลเต็ม");
    }
  }

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      set("avatar", await shrink(file, 256));
    } catch {
      toast.error("กรุณาเลือกไฟล์รูป");
    }
  }

  return (
    <Page title="Profile" actions={<button className={dark} onClick={handleSave}>Save</button>}>
      <div className="max-w-xl">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          {form.avatar ? (
            <img src={form.avatar} alt="รูปโปรไฟล์" className="size-28 rounded-full object-cover" />
          ) : (
            <span className="flex size-28 items-center justify-center rounded-full bg-[#75716b] text-white">
              <User size={48} />
            </span>
          )}
          <label className={light}>
            Upload profile picture
            <input type="file" accept="image/*" className="sr-only" onChange={upload} />
          </label>
        </div>
        {field("name", "Name")}
        {field("username", "Username")}
        {field("email", "Email")}
        <label className="block text-[#75716b]">Bio (max 120 letters)
          <textarea className={`${input} mt-1 block w-full`} rows={4} maxLength={120}
            value={form.bio} onChange={(e) => set("bio", e.target.value)} />
        </label>
      </div>
    </Page>
  );
}

const notices = [
  { id: 1, text: "Jacob Lash commented on your article.", time: "4 hours ago" },
  { id: 2, text: "Jacob Lash liked your article.", time: "5 hours ago" },
];

export function Notifications() {
  return (
    <Page title="Notification">
      {notices.map((n) => (
        <div key={n.id} className="flex justify-between gap-4 border-b border-[#dad6d1] py-5">
          <div>
            <p>{n.text}</p>
            <p className="text-sm text-orange-400">{n.time}</p>
          </div>
          <Link to="/post/1" className="font-semibold underline">View</Link>
        </div>
      ))}
    </Page>
  );
}

const empty = { current: "", next: "", confirm: "" };

export function ResetPassword() {
  const [form, setForm] = useState(empty);
  const [open, setOpen] = useState(false);
  const field = (key, label) => (
    <AuthField label={label} type="password" placeholder={label} value={form[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
  );

  function ask() {
    if (form.current !== getAdmin().password) return toast.error("Current password ไม่ถูกต้อง");
    if (form.next.length < 8) return toast.error("New password ต้องมีอย่างน้อย 8 ตัว");
    if (form.next !== form.confirm) return toast.error("รหัสผ่านใหม่ไม่ตรงกัน");
    setOpen(true);
  }

  function reset() {
    save("account", { ...getAdmin(), password: form.next });
    setForm(empty);
    setOpen(false);
    toast.success("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
  }

  return (
    <Page title="Reset password" actions={<button className={dark} onClick={ask}>Reset password</button>}>
      <div className="max-w-sm">
        {field("current", "Current password")}
        {field("next", "New password")}
        {field("confirm", "Confirm new password")}
      </div>
      <Confirm open={open} title="Reset password" text="Do you want to reset your password?" action="Reset"
        onConfirm={reset} onClose={() => setOpen(false)} />
    </Page>
  );
}
