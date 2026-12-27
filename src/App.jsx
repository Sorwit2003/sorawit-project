import { useState } from "react";
import { NavBar, HeroSection, Footer } from "./components/Sections";
import ArticleSection from "./components/ArticleSection";
import ArticleDetail from "./components/ArticleDetail";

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