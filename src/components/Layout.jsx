// src/components/Layout.jsx
// ✅ REUSABLE LAYOUT — wrap any page with <Layout> to get the shared Header + Footer

import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
