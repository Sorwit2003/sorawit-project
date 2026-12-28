import { NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { User, KeyRound } from "lucide-react";
import Avatar from "../components/Avatar";
import { getUser } from "../lib/auth";

function MemberLayout() {
  const { pathname } = useLocation();
  const user = getUser();
  if (!user) return <Navigate to="/login" replace />;

  const link = ({ isActive }) => `flex items-center gap-2 py-2 ${isActive ? "font-semibold" : "text-[#75716b]"}`;

  return (
    <main className="mx-auto min-h-[640px] max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center gap-3 text-xl">
        <Avatar src={user.avatar} className="size-12" />
        <span className="text-[#75716b]">{user.name}</span>
        <span className="border-l pl-3 font-semibold">{pathname === "/profile" ? "Profile" : "Reset password"}</span>
      </div>
      <div className="flex flex-col gap-6 md:flex-row">
        <aside className="flex gap-6 md:w-52 md:flex-col md:gap-1">
          <NavLink to="/profile" className={link}><User size={18} /> Profile</NavLink>
          <NavLink to="/reset-password" className={link}><KeyRound size={18} /> Reset password</NavLink>
        </aside>
        <div className="flex-1 rounded-2xl bg-[#efeeeb] p-6 md:p-10">
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default MemberLayout;