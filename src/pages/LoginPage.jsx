import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AuthField from "../components/AuthField";
import { login } from "../lib/auth";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) return setError("กรุณากรอก Email และ Password");
    const message = login(email.trim().toLowerCase(), password);
    if (message) return setError(message);
    toast.success("เข้าสู่ระบบสำเร็จ");
    navigate("/");
  }

  return (
    <main className="px-4">
      <form onSubmit={handleSubmit} noValidate className="mx-auto my-14 max-w-[708px] rounded-2xl bg-[#efeeeb] px-6 py-14 text-center md:px-28">
        <h1 className="mb-10 text-4xl font-semibold">Log in</h1>
        <AuthField label="Email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <AuthField label="Password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p role="alert" className="mb-5 text-red-600">{error}</p>}
        <button className="cursor-pointer rounded-full bg-[#26231e] px-9 py-3 text-white">Log in</button>
        <p className="mt-10 text-[#75716b]">
          Don't have any account? <Link to="/signup" className="ml-2 text-[#26231e] underline">Sign up</Link>
        </p>
      </form>
    </main>
  );
}

export default LoginPage;