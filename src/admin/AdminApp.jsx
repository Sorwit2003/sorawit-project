import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { FileText, Folder, User, Bell, KeyRound, ExternalLink } from "lucide-react";

// เมนู: [path, ชื่อเมนู, ไอคอน]
const menu = [
  ["articles", "Article management", FileText],
  ["categories", "Category management", Folder],
  ["profile", "Profile", User],
  ["notifications", "Notification", Bell],
  ["reset-password", "Reset password", KeyRound],
];

const item = "flex shrink-0 items-center gap-3 px-5 py-3 text-sm";

function AdminApp() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex overflow-x-auto bg-[#efeeeb] md:w-64 md:shrink-0 md:flex-col">
        <div className="hidden p-6 md:block">
          <p className="text-4xl font-semibold">hh<span className="text-[#12b279]">.</span></p>
          <p className="text-orange-300">Admin panel</p>
        </div>
        {menu.map(([path, label, Icon]) => (
          <NavLink
            key={path}
            to={`/admin/${path}`}
            className={({ isActive }) => `${item} ${isActive ? "bg-[#dad6d1]" : "text-[#75716b]"}`}
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
        <Link to="/" className={`${item} md:mt-auto`}>
          <ExternalLink size={18} /> hh. website
        </Link>
      </aside>

      <main className="min-w-0 flex-1 p-6">
        <Routes>
          <Route index element={<Navigate to="articles" replace />} />
          {menu.map(([path, label]) => (
            <Route key={path} path={path} element={<h1 className="text-xl font-semibold">{label}</h1>} />
          ))}
        </Routes>
      </main>
    </div>
  );
}

export default AdminApp;