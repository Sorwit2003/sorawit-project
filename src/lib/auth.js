const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) ?? fallback;
const currentEmail = () => read("currentUser", null)?.email;
const findMe = () => read("users", []).find((u) => u.email === currentEmail());

function updateMe(changes) {
  const users = read("users", []).map((u) => (u.email === currentEmail() ? { ...u, ...changes } : u));
  localStorage.setItem("users", JSON.stringify(users));
}

export const getUser = () => findMe() ?? null;
export const logout = () => localStorage.removeItem("currentUser");
export const checkPassword = (password) => findMe()?.password === password;
export const changePassword = (password) => updateMe({ password });

export function updateProfile({ name, username, avatar }) {
  const taken = read("users", []).some((u) => u.username === username && u.email !== currentEmail());
  if (taken) return "Username นี้ถูกใช้แล้ว";
  updateMe({ name, username, avatar });
  return "";
}

export function signUp(user) {
  const users = read("users", []);
  const errors = {};
  if (users.some((u) => u.email === user.email)) errors.email = "อีเมลนี้ถูกใช้แล้ว";
  if (users.some((u) => u.username === user.username)) errors.username = "Username นี้ถูกใช้แล้ว";
  if (Object.keys(errors).length === 0) localStorage.setItem("users", JSON.stringify([...users, user]));
  return errors;
}

export function login(email, password) {
  const user = read("users", []).find((u) => u.email === email);
  if (!user) return "ไม่พบบัญชีผู้ใช้งานนี้ในระบบ";
  if (user.password !== password) return "Password ไม่ถูกต้อง";
  localStorage.setItem("currentUser", JSON.stringify({ email }));
  return "";
}