const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) ?? fallback;

export const getUser = () => read("currentUser", null);
export const logout = () => localStorage.removeItem("currentUser");

export function signUp(user) {
  const users = read("users", []);
  const errors = {};
  if (users.some((u) => u.email === user.email)) errors.email = "อีเมลนี้ถูกใช้แล้ว";
  if (users.some((u) => u.username === user.username)) errors.username = "Username นี้ถูกใช้แล้ว";
  if (Object.keys(errors).length === 0) {
    localStorage.setItem("users", JSON.stringify([...users, user]));
  }
  return errors;
}

export function login(email, password) {
  const user = read("users", []).find((u) => u.email === email);
  if (!user) return "ไม่พบบัญชีผู้ใช้งานนี้ในระบบ";
  if (user.password !== password) return "Password ไม่ถูกต้อง";
  localStorage.setItem("currentUser", JSON.stringify({ name: user.name, email }));
  return "";
}