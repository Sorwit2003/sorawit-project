import { blogPosts } from "../data/blogPosts";

export function load(key, fallback) {
  return JSON.parse(localStorage.getItem("admin:" + key)) ?? fallback;
}

export function save(key, value) {
  localStorage.setItem("admin:" + key, JSON.stringify(value));
}

export const getArticles = () =>
  load("articles", blogPosts.map((p) => ({ ...p, status: "Published" })));

export const getCategories = () =>
  load("categories", ["Cat", "General", "Inspiration", "Web", "Content"]);

export const getAdmin = () =>
  load("account", {
    name: "Thompson P.",
    username: "thompson",
    email: "adminthompson@gmail.com",
    password: "admin1234",
    bio: "I am a pet enthusiast and freelance writer.",
    avatar: "",
  });