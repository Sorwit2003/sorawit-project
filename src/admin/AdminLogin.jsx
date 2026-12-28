import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AuthField from "../components/AuthField";
import { getAdmin } from "./store";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const admin = getAdmin();

    if (email.trim().toLowerCase() !== admin.email.toLowerCase() || password !== admin.password) {
      setHasError(true);
      toast.error("Your password is incorrect or this email doesn't exist", {
        description: "Please try another password or email",
      });
      return;
    }

    sessionStorage.setItem("isAdmin", "yes");
    navigate("/admin/articles");
  }

  return (
    <main className="px-4 pt-16">
      <form onSubmit={handleSubmit} className="mx-auto max-w-xl rounded-2xl bg-[#efeeeb] px-6 py-10 text-center md:px-20">
        <p className="text-orange-300">Admin panel</p>
        <h1 className="mb-8 text-3xl font-semibold">Log in</h1>
        <AuthField label="Email" type="email" placeholder="Email" error={hasError ? " " : ""}
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <AuthField label="Password" type="password" placeholder="Password" error={hasError ? " " : ""}
          value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="cursor-pointer rounded-full bg-[#26231e] px-8 py-3 text-white">Log in</button>
      </form>
    </main>
  );
}

export default AdminLogin;