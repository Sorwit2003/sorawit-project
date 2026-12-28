import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import AuthField from "../components/AuthField";
import { signUp } from "../lib/auth";

const card = "mx-auto my-14 max-w-[708px] rounded-2xl bg-[#efeeeb] px-6 py-14 text-center md:px-28";
const button = "inline-block cursor-pointer rounded-full bg-[#26231e] px-9 py-3 text-white";

function SignUpPage() {
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const user = {
      ...form,
      name: form.name.trim(),
      username: form.username.trim().toLowerCase(),
      email: form.email.trim().toLowerCase(),
    };
    const found = {};
    if (!user.name) found.name = "กรุณากรอกชื่อ";
    if (!/^\w{3,}$/.test(user.username)) found.username = "ใช้ a-z, 0-9 หรือ _ อย่างน้อย 3 ตัว";
    if (!/^\S+@\S+\.\S+$/.test(user.email)) found.email = "รูปแบบอีเมลไม่ถูกต้อง";
    if (user.password.length < 8) found.password = "Password ต้องมีอย่างน้อย 8 ตัว";

    const result = Object.keys(found).length ? found : signUp(user);
    setErrors(result);
    if (Object.keys(result).length === 0) setDone(true);
  }

  const field = (name, label, type = "text", placeholder = label) => (
    <AuthField
      label={label} type={type} placeholder={placeholder} error={errors[name]}
      value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })}
    />
  );

  if (done) {
    return (
      <main className="px-4">
        <div className={card}>
          <CircleCheck size={64} className="mx-auto text-[#12b279]" />
          <h1 className="my-8 text-3xl font-semibold">Registration success</h1>
          <Link to="/login" className={button}>Continue</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-4">
      <form onSubmit={handleSubmit} noValidate className={card}>
        <h1 className="mb-10 text-4xl font-semibold">Sign up</h1>
        {field("name", "Name", "text", "Full name")}
        {field("username", "Username")}
        {field("email", "Email", "email")}
        {field("password", "Password", "password")}
        <button className={button}>Sign up</button>
        <p className="mt-10 text-[#75716b]">
          Already have an account? <Link to="/login" className="ml-2 text-[#26231e] underline">Log in</Link>
        </p>
      </form>
    </main>
  );
}

export default SignUpPage;