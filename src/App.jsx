import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tales from "./pages/Tales";
import Category from "./pages/Category";
import Kaleidoscope from "./pages/Kaleidoscope";
import Article from "./pages/Article";
import Magazines, { MagazineIssue } from "./pages/Magazines";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Membership from "./pages/Membership";
import Subscription from "./pages/Subscription";
import Login from "./pages/Login";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import RecentPosts from "./pages/RecentPosts";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tales" element={<Tales />} />
          <Route path="/tales/:category" element={<Category />} />
          <Route path="/recent-posts" element={<RecentPosts/>} />
          <Route path="/kaleidoscope" element={<Kaleidoscope />} />
          <Route path="/article/:category/:slug" element={<Article />} />
          <Route path="/magazines" element={<Magazines />} />
          <Route path="/magazines/:id" element={<MagazineIssue />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
