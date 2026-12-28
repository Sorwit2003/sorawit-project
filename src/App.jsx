import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { NavBar, HeroSection, Footer } from "./components/Sections";
import ArticleSection from "./components/ArticleSection";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import MemberLayout from "./pages/MemberLayout";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import AdminApp from "./admin/AdminApp";

function LandingPage() {
  const navigate = useNavigate();

  function openPost(post) {
    let id = post.id;
    if (post.key.startsWith("local-")) {
      const isMine = post.category === "Web" || post.category === "Content";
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

function Site() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<MemberLayout />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="*" element={<Site />} />
      </Routes>
      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
}

export default App;