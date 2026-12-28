import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Avatar from "../components/Avatar";
import AuthField from "../components/AuthField";
import { getUser, updateProfile } from "../lib/auth";

function ProfilePage() {
  const [form, setForm] = useState(() => getUser());
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      // ย่อและตัดรูปเป็นสี่เหลี่ยมจัตุรัส เพื่อไม่ให้ localStorage เต็ม
      const image = await createImageBitmap(file);
      const size = Math.min(image.width, image.height);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      canvas.getContext("2d").drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 256, 256);
      setForm((f) => ({ ...f, avatar: canvas.toDataURL("image/jpeg", 0.85) }));
    } catch {
      toast.error("ใช้ไฟล์นี้ไม่ได้ กรุณาเลือกไฟล์รูป");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const username = form.username.trim().toLowerCase();
    if (!name || !/^\w{3,}$/.test(username)) return setError("กรอกชื่อ และ Username (a-z, 0-9, _) อย่างน้อย 3 ตัว");
    const message = updateProfile({ name, username, avatar: form.avatar });
    setError(message);
    if (message) return;
    toast.success("Saved profile", { description: "อัปเดตโปรไฟล์เรียบร้อยแล้ว" });
    navigate("/profile", { replace: true }); // ให้ Navbar อัปเดต
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-[#dad6d1] pb-6">
        <Avatar src={form.avatar} className="size-28" />
        <label className="cursor-pointer rounded-full border border-[#75716b] bg-white px-6 py-3">
          Upload profile picture
          <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
        </label>
      </div>
      <AuthField label="Name" value={form.name} onChange={change("name")} />
      <AuthField label="Username" value={form.username} onChange={change("username")} />
      <AuthField label="Email" value={form.email} disabled />
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <button className="cursor-pointer rounded-full bg-[#26231e] px-8 py-3 text-white">Save</button>
    </form>
  );
}

export default ProfilePage;