// src/components/Header.jsx
import { useState, useEffect, useRef } from "react";

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const browseRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (browseRef.current && !browseRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
    document.body.style.overflow = drawerOpen ? "" : "hidden";
  };

  return (
    <header id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="nav-inner">
        {/* LEFT: Logo */}
        <div className="nav-left">
          <a href="#" className="logo">
            <div className="logo-icon">
              <img src="assets/logo watermark.png" alt="logo" />
            </div>
            <span className="logo-text">PRIME-BASKET</span>
          </a>
        </div>

        {/* CENTER: Browse + Search */}
        <div className="nav-center">
          <div className="browse-wrapper" ref={browseRef}>
            <button
              className={`browse-btn${dropdownOpen ? " open" : ""}`}
              id="browseBtn"
              aria-expanded={dropdownOpen}
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
              }}
            >
              <span className="bar-icon">
                <span></span>
                <span></span>
                <span></span>
              </span>
              Browse All Categories
              <i className="fa fa-chevron-down chevron"></i>
            </button>

            <nav
              className={`dropdown-menu${dropdownOpen ? " open" : ""}`}
              id="dropdownMenu"
              role="menu"
            >
              <a href="#"><i className="fas fa-laptop"></i> Electronics</a>
              <a href="#"><i className="fas fa-tshirt"></i> Fashion</a>
              <a href="#"><i className="fas fa-home"></i> Home &amp; Garden</a>
              <a href="#"><i className="fas fa-car"></i> Automotive</a>
              <a href="#"><i className="fas fa-football-ball"></i> Sports</a>
              <a href="#"><i className="fas fa-book"></i> Books</a>
              <a href="#"><i className="fas fa-gamepad"></i> Gaming</a>
              <a href="#"><i className="fas fa-baby"></i> Baby &amp; Kids</a>
              <a href="#"><i className="fas fa-heartbeat"></i> Health &amp; Beauty</a>
            </nav>
          </div>
          <br />
          {/* Search */}
          <div className="search-wrapper">
            <div className="search-form">
              <input type="text" placeholder="Search for items..." aria-label="Search" />
              <button className="search-btn" aria-label="Search">
                <i className="fas fa-search"></i>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Nav Icons */}
        <div className="nav-right">
          <div className="nav-icons">
            <a href="#" className="nav-icon-btn">
              <span className="icon-wrap">
                <i className="fas fa-sync-alt"></i>
                <span className="badge">0</span>
              </span>
              <span className="label">Compare</span>
            </a>
            <a href="#" className="nav-icon-btn">
              <span className="icon-wrap">
                <i className="fas fa-heart"></i>
                <span className="badge">0</span>
              </span>
              <span className="label">Wishlist</span>
            </a>
            <a href="#" className="nav-icon-btn">
              <span className="icon-wrap">
                <i className="fas fa-shopping-cart"></i>
                <span className="badge">0</span>
              </span>
              <span className="label">Cart</span>
            </a>
            <a href="#" className="nav-icon-btn">
              <span className="icon-wrap">
                <i className="fas fa-user"></i>
              </span>
              <span className="label">Account</span>
            </a>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className={`hamburger${drawerOpen ? " open" : ""}`}
          id="hamburger"
          aria-label="Toggle menu"
          aria-expanded={drawerOpen}
          onClick={toggleDrawer}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer${drawerOpen ? " open" : ""}`} id="mobileDrawer">
        {/* Mobile Search */}
        <div className="mobile-search">
          <div className="search-form">
            <input type="text" placeholder="Search for items..." aria-label="Search" />
            <button className="search-btn" aria-label="Search">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>

        {/* Mobile Nav Icons */}
        <div className="mobile-nav-icons">
          <a href="#" className="nav-icon-btn">
            <span className="icon-wrap"><i className="fas fa-sync-alt"></i><span className="badge">0</span></span>
            <span className="label">Compare</span>
          </a>
          <a href="#" className="nav-icon-btn">
            <span className="icon-wrap"><i className="fas fa-heart"></i><span className="badge">0</span></span>
            <span className="label">Wishlist</span>
          </a>
          <a href="#" className="nav-icon-btn">
            <span className="icon-wrap"><i className="fas fa-shopping-cart"></i><span className="badge">0</span></span>
            <span className="label">Cart</span>
          </a>
          <a href="#" className="nav-icon-btn">
            <span className="icon-wrap"><i className="fas fa-user"></i></span>
            <span className="label">Account</span>
          </a>
        </div>

        {/* Mobile Categories */}
        <div className="mobile-categories">
          <p>Browse Categories</p>
          <a href="#"><i className="fas fa-laptop"></i> Electronics</a>
          <a href="#"><i className="fas fa-tshirt"></i> Fashion</a>
          <a href="#"><i className="fas fa-home"></i> Home &amp; Garden</a>
          <a href="#"><i className="fas fa-car"></i> Automotive</a>
          <a href="#"><i className="fas fa-football-ball"></i> Sports</a>
          <a href="#"><i className="fas fa-book"></i> Books</a>
          <a href="#"><i className="fas fa-gamepad"></i> Gaming</a>
          <a href="#"><i className="fas fa-heartbeat"></i> Health &amp; Beauty</a>
        </div>
      </div>
    </header>
  );
}
