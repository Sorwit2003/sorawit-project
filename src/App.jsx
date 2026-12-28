import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { NavBar, HeroSection, Footer } from "./components/Sections";
import ArticleSection from "./components/ArticleSection";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Toaster } from "@/components/ui/sonner";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";

function LandingPage() {
  const navigate = useNavigate();

  function openPost(post) {
    let id = post.id; // บทความจาก Server ใช้ id เดิม
    <Route path="*" element={<NotFoundPage />} />

    if (post.key.startsWith("local-")) {
      const isMine = post.category === "Web" || post.category === "Content";
      // ในไฟล์ id 3–8 คือบทความเดียวกับ id 1–6 บน Server
      id = isMine ? `my-${post.id}` : post.id - 2;
    }

    navigate(`/post/${id}`);
  }

  return (
    <>
      <HeroSection />
      <ArticleSection onSelect={openPost} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;