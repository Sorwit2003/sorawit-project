import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { FileText, Folder, User, Bell, KeyRound, ExternalLink, LogOut } from "lucide-react";
import AdminLogin from "./AdminLogin";
import ArticleList from "./Articles";
import ArticleForm from "./ArticleForm";
import { CategoryList } from "./Categories";
import CategoryForm from "./CategoryForm";
import { Profile, Notifications, ResetPassword } from "./Account";

const menu = [
  ["articles", "Article management", FileText],
  ["categories", "Category management", Folder],
  ["profile", "Profile", User],
  ["notifications", "Notification", Bell],
  ["reset-password", "Reset password", KeyRound],
];

const item = "flex shrink-0 items-center gap-3 px-5 py-3 text-sm";

function AdminLayout() {
  const navigate = useNavigate();

  if (sessionStorage.getItem("isAdmin") !== "yes") {
    return <Navigate to="/admin/login" replace />;
  }

  function logout() {
    sessionStorage.removeItem("isAdmin");
    navigate("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex overflow-x-auto bg-[#efeeeb] md:w-64 md:shrink-0 md:flex-col">
        <div className="hidden p-6 md:block">
          <p className="text-4xl font-semibold">hh<span className="text-[#12b279]">.</span></p>
          <p className="text-orange-300">Admin panel</p>
        </div>
        {menu.map(([path, label, Icon]) => (
          <NavLink key={path} to={`/admin/${path}`}
            className={({ isActive }) => `${item} ${isActive ? "bg-[#dad6d1]" : "text-[#75716b]"}`}>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
        <Link to="/" className={`${item} md:mt-auto`}>
          <ExternalLink size={18} /> hh. website
        </Link>
        <button onClick={logout} className={`${item} cursor-pointer`}>
          <LogOut size={18} /> Log out
        </button>
      </aside>

      <main className="min-w-0 flex-1">
        <Routes>
          <Route index element={<Navigate to="articles" replace />} />
          <Route path="articles" element={<ArticleList />} />
          <Route path="articles/new" element={<ArticleForm key="new" />} />
          <Route path="articles/:id" element={<ArticleForm />} />
          <Route path="categories" element={<CategoryList />} />
          <Route path="categories/new" element={<CategoryForm key="new" />} />
          <Route path="categories/:name" element={<CategoryForm />} />
          <Route path="profile" element={<Profile />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="reset-password" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/admin/articles" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route path="*" element={<AdminLayout />} />
    </Routes>
  );
}
