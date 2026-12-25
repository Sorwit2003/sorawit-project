import { useState } from "react";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import ArticleDetail from "./components/ArticleDetail";
import Footer from "./components/Footer";

function App() {
  const [selectedPost, setSelectedPost] = useState(null);

  function openPost(post) {
    setSelectedPost(post);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <NavBar />
      {selectedPost ? (
        <ArticleDetail post={selectedPost} />
      ) : (
        <>
          <HeroSection />
          <ArticleSection onSelect={openPost} />
        </>
      )}
      <Footer />
    </>
  );
}

export default App;