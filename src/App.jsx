// src/App.jsx
import { useState, useRef } from "react";
import Layout from "./components/Layout";
import HeroSlider from "./components/HeroSlider";
import HomePage from "./pages/HomePage";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const toastRef = useRef(null);

  const addCart = (btn) => {
    setCartCount((prev) => prev + 1);

    // Toast notification
    const toast = document.getElementById("toast");
    if (toast) {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(100px)";
      }, 2200);
    }

    // Button feedback
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.style.cssText = "background:var(--green);color:#fff;";
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.cssText = "";
    }, 1600);
  };

  return (
    <>
      <Layout>
        <HeroSlider />
        <HomePage onAddCart={addCart} />
      </Layout>

      {/* TOAST */}
      <div
        id="toast"
        style={{ opacity: 0, transform: "translateY(100px)", transition: "all 0.3s" }}
      >
        <i className="fas fa-check-circle"></i> Item added to cart!
      </div>
    </>
  );
}
