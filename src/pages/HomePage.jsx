// src/pages/HomePage.jsx
import { useState, useRef } from "react";

const products = [
  { cat: "baking", badge: "Sale", badgeCls: "bs", img: "assets/redrice.png", alt: "Seeds", brand: "NestFood", name: "Red Quinoa Rice", stars: "★★★★☆", reviews: 22, newPrice: "$28.85", oldPrice: "$32.69" },
  { cat: "meats", badge: "Hot", badgeCls: "bh", img: "assets/chickenmeatballs.png", alt: "Chicken", brand: "NestFood", name: "Chicken Meatballs", stars: "★★★★★", reviews: 30, newPrice: "$52.85", oldPrice: "$62.69" },
  { cat: "baking", badge: "-14%", badgeCls: "bo", img: "assets/cornkernels.png", alt: "Kettle Corn", brand: "Country Creek", name: "Sweet Corn Kernels", stars: "★★★★☆", reviews: 18, newPrice: "$48.85", oldPrice: "$56.69" },
  { cat: "fruits", badge: "New", badgeCls: "bn", img: "assets/banana.png", alt: "Crispy", brand: "Country Creek", name: "Foster Farms Bananas", stars: "★★★☆☆", reviews: 12, newPrice: "$17.85", oldPrice: "$24.69" },
  { cat: "veg", badge: "Sale", badgeCls: "bs", img: "assets/leafy-greens.png", alt: "Vegetables", brand: "Country Creek", name: "Green Leafy Vegetables", stars: "★★★★★", reviews: 45, newPrice: "$23.85", oldPrice: "$32.69" },
  { cat: "dairy", badge: "Hot", badgeCls: "bh", img: "assets/greekyogurt.png", alt: "Yogurt", brand: "Country Creek", name: "Vanilla Greek Yogurt", stars: "★★★★☆", reviews: 26, newPrice: "$94.85", oldPrice: "$108.69" },
  { cat: "dairy", badge: "-10%", badgeCls: "bo", img: "assets/icecreamcone.png", alt: "Ice cream", brand: "Haagen-Daz", name: "Caramel Cone Ice Cream", stars: "★★★★★", reviews: 55, newPrice: "$22.85", oldPrice: "$30.69" },
  { cat: "meats", badge: "Sale", badgeCls: "bs", img: "assets/fishfillets.png", alt: "Fish", brand: "Haagen-Daz", name: "Battered Fish Fillets", stars: "★★★★☆", reviews: 20, newPrice: "$25.85", oldPrice: "$35.69" },
  { cat: "meats", badge: "New", badgeCls: "bn", img: "assets/seafood.webp", alt: "Seafood", brand: "Haagen-Daz", name: "Seafoods Stuffed", stars: "★★★★☆", reviews: 14, newPrice: "$55.85", oldPrice: "$70.69" },
  { cat: "baking", badge: "-8%", badgeCls: "bo", img: "assets/ginger ale.webp", alt: "Ginger Ale", brand: "Haagen-Daz", name: "Dry Ginger Ale", stars: "★★★★☆", reviews: 22, newPrice: "$35.85", oldPrice: "$44.69" },
  { cat: "veg", badge: "Sale", badgeCls: "bs", img: "assets/olive-oil.png", alt: "Olive oil", brand: "Talero's Place", name: "Extra virgin Olive oil", stars: "★★★★★", reviews: 35, newPrice: "$90.00", oldPrice: "$110.00" },
  { cat: "veg", badge: "New", badgeCls: "bn", img: "assets/frozen-vegetables.webp", alt: "Broccoli", brand: "Talero's Place", name: "Frozen vegetables", stars: "★★★☆☆", reviews: 9, newPrice: "$11.00", oldPrice: "$16.00" },
  { cat: "fruits", badge: "Hot", badgeCls: "bh", img: "assets/frozenmix.png", alt: "Berries", brand: "Marschen", name: "Frozen Fruits", stars: "★★★★★", reviews: 41, newPrice: "$79.00", oldPrice: "$95.00" },
  { cat: "dairy", badge: "Sale", badgeCls: "bs", img: "assets/chocolates.png", alt: "Chocolates", brand: "Marschen", name: "Dry Fruit Chocolates", stars: "★★★★☆", reviews: 27, newPrice: "$79.00", oldPrice: "$95.00" },
  { cat: "fruits", badge: "-5%", badgeCls: "bo", img: "assets/dried-fruits.png", alt: "Dried fruit", brand: "USM Noodle", name: "Mixed Dried fruits", stars: "★★★★★", reviews: 60, newPrice: "$54.00", oldPrice: "$65.00" },
];

const deals = [
  { badge: "-30%", img: "assets/fresh-eggs.webp", alt: "Fresh Eggs", title: "Farm Fresh Grade A Large Eggs", seller: "Haagen-Daz", newPrice: "$31.00", oldPrice: "$44.00" },
  { badge: "-20%", img: "assets/fresh-broccoli.jpg", alt: "Fresh Broccoli", title: "Naturally Fresh Broccoli", seller: "Haagen-Daz", newPrice: "$31.00", oldPrice: "$44.00" },
  { badge: "-10%", img: "assets/watermelon.png", alt: "Organic Watermelon", title: "Organic Watermelon", seller: "Haagen-Daz", newPrice: "$31.00", oldPrice: "$44.00" },
  { badge: "-15%", img: "assets/melted-waffle.png", alt: "Chocolate Waffles", title: "Chocolate Waffles", seller: "Talero's Print", newPrice: "$32.00", oldPrice: "$44.00" },
];

const categories = [
  { img: "assets/category-1.png", name: "Milks & Dairies", count: 2 },
  { img: "assets/category-2.png", name: "Wines & Alcohol", count: 3 },
  { img: "assets/category-3.png", name: "Clothing & Beauty", count: 4 },
  { img: "assets/category-4.png", name: "Pet Foods & Toy", count: 2 },
  { img: "assets/category-5.png", name: "Packaged Fast Food", count: 5 },
  { img: "assets/category-6.png", name: "Baking Material", count: 17 },
  { img: "assets/category-7.png", name: "Vegetables & Tubers", count: 3 },
  { img: "assets/category-10.png", name: "Fresh Seafood", count: 2 },
];

const multiCols = [
  {
    title: "Top Selling",
    items: [
      { img: "assets/chickenmeatballs.png", name: "Chicken Meatballs", brand: "NestFood", price: "$52.85", old: "$62.69" },
      { img: "assets/cornkernels.png", name: "Sweet & Salty Corn Kernels", brand: "Country Creek", price: "$48.85", old: "$56.69" },
      { img: "assets/fishfillets.png", name: "Battered Fish Fillets", brand: "Haagen-Daz", price: "$25.85", old: "$35.69" },
    ],
  },
  {
    title: "Trending Products",
    items: [
      { img: "assets/watermelon.png", name: "Organic Watermelon", brand: "NestFood", price: "$61.50", old: "$75.00" },
      { img: "assets/leafy-greens.png", name: "Green leafy vegetables", brand: "Talero's Place", price: "$11.00", old: "$16.00" },
      { img: "assets/fishfillets.png", name: "Battered Fish Fillets", brand: "Haagen-Daz", price: "$25.85", old: "$35.69" },
    ],
  },
  {
    title: "Recently Added",
    items: [
      { img: "assets/red-pears.png", name: "Organic Red Pear", brand: "NestFood", price: "$26.55", old: "$35.00" },
      { img: "assets/chickenmeatballs.png", name: "Chicken Meatballs", brand: "NestFood", price: "$52.85", old: "$62.69" },
      { img: "assets/cornkernels.png", name: "Sweet & Salty Corn Kernels", brand: "Country Creek", price: "$46.35", old: "$58.69" },
    ],
  },
  {
    title: "Top Rated",
    items: [
      { img: "assets/chocolates.png", name: "Dry Fruit Chocolates", brand: "Country Creek", price: "$23.85", old: "$32.69" },
      { img: "assets/fresh-eggs.webp", name: "Farm Fresh Grade A Large Eggs", brand: "Haagen-Daz", price: "$33.00", old: "$40.00" },
      { img: "assets/chickenmeatballs.png", name: "Chicken Meatballs", brand: "NestFood", price: "$52.85", old: "$62.69" },
    ],
  },
];

export default function HomePage({ onAddCart }) {
  const [activeTab, setActiveTab] = useState("all");

  const filterTab = (cat) => setActiveTab(cat);

  const filteredProducts = activeTab === "all"
    ? products
    : products.filter((p) => p.cat === activeTab);

  return (
    <>
      {/* POPULAR PRODUCTS */}
      <section className="products-section">
        <div className="container">
          <div className="sec-header">
            <div>
              <div className="sec-title">Popular Products</div>
            </div>
            <div className="tabs">
              {["all", "baking", "fruits", "dairy", "meats", "veg"].map((cat) => (
                <button
                  key={cat}
                  className={`tab-btn${activeTab === cat ? " active" : ""}`}
                  onClick={() => filterTab(cat)}
                >
                  {cat === "all" ? "All" : cat === "baking" ? "Baking material" : cat === "fruits" ? "Fresh Fruits" : cat === "dairy" ? "Milks & Dairies" : cat === "meats" ? "Meats" : "Vegetables"}
                </button>
              ))}
            </div>
          </div>

          <div className="products-layout">
            <div>
              <div className="products-grid" id="pGrid">
                {filteredProducts.map((p, i) => (
                  <div key={i} className="pcard" data-cat={p.cat}>
                    <span className={`pbadge ${p.badgeCls}`}>{p.badge}</span>
                    <button className="pwish"><i className="far fa-heart"></i></button>
                    <div className="pimg"><img src={p.img} alt={p.alt} /></div>
                    <div className="pbrand">{p.brand}</div>
                    <div className="pname">{p.name}</div>
                    <div className="pstars">{p.stars} <span>({p.reviews})</span></div>
                    <div className="pprice">
                      <span className="pnew">{p.newPrice}</span>
                      <span className="pold">{p.oldPrice}</span>
                    </div>
                    <button className="padd" onClick={(e) => onAddCart(e.currentTarget)}>
                      <i className="fas fa-shopping-cart"></i> Add
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="sidebar">
              <div className="cat-box">
                <h3>Category</h3>
                {[
                  { icon: "fa-mortar-pestle", name: "Baking material", count: 12 },
                  { icon: "fa-bread-slice", name: "Bread and Juice", count: 8 },
                  { icon: "fa-spa", name: "Clothing & beauty", count: 5 },
                  { icon: "fa-tag", name: "Deals Of The Day", count: 4 },
                  { icon: "fa-apple-alt", name: "Fresh Fruit", count: 15 },
                  { icon: "fa-fish", name: "Fresh Seafood", count: 7 },
                  { icon: "fa-cheese", name: "Milks and Dairies", count: 10 },
                  { icon: "fa-paw", name: "Pet Foods & Toy", count: 3 },
                  { icon: "fa-carrot", name: "Vegetables", count: 18 },
                  { icon: "fa-wine-glass", name: "Wines & Drinks", count: 9 },
                ].map((c, i) => (
                  <div key={i} className="cat-item">
                    <div className="cat-item-l">
                      <div className="cicon"><i className={`fas ${c.icon}`}></i></div>
                      {c.name}
                    </div>
                    <span className="ccnt">{c.count}</span>
                  </div>
                ))}
              </div>
              <div className="tags-box">
                <h3>Product Tags</h3>
                {["Brown", "Coffee", "Cream", "Holo Foods", "Meats", "Organic", "Snack", "Vegetables"].map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEALS OF THE DAY */}
      <section className="deals-section">
        <div className="deals-header">
          <h2 className="deals-title">Deals Of The Day</h2>
          <a href="#" className="deals-all-link">All Deals <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px" }}></i></a>
        </div>
        <div className="deals-grid">
          {deals.map((d, i) => (
            <div key={i} className="prod-card">
              <div className="card-img-zone">
                <span className="disc-badge">{d.badge}</span>
                <img src={d.img} alt={d.alt} />
              </div>
              <div className="card-info">
                <div className="card-title">{d.title}</div>
                <div className="card-seller">{d.seller}</div>
                <div className="card-price-row">
                  <span className="price-new">{d.newPrice}</span>
                  <span className="price-old">{d.oldPrice}</span>
                  <button className="padd" onClick={(e) => onAddCart(e.currentTarget)}>
                    <i className="fas fa-shopping-cart"></i> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER TRIO */}
      <div className="container">
        <div className="banners">
          <div className="bcard b1">
            <div className="btext">
              <h2>Everyday Fresh &amp; Clean with Our Products</h2>
              <a href="#" className="bbtn">Shop Now <i className="fa-solid fa-arrow-right" style={{ fontSize: "8px" }}></i></a>
            </div>
            <div className="bimg"><img src="assets/fresh&clean.png" alt="" /></div>
          </div>
          <div className="bcard b2">
            <div className="btext">
              <h2>Make your Breakfast Healthy &amp; Easy</h2>
              <a href="#" className="bbtn">Shop Now <i className="fa-solid fa-arrow-right" style={{ fontSize: "8px" }}></i></a>
            </div>
            <div className="bimg"><img src="assets/healthy-breakfast.png" alt="" /></div>
          </div>
          <div className="bcard b3">
            <div className="btext">
              <h2>The best Organic in Products Online</h2>
              <a href="#" className="bbtn">Shop Now <i className="fa-solid fa-arrow-right" style={{ fontSize: "8px" }}></i></a>
            </div>
            <div className="bimg"><img src="assets/organic-food.png" alt="" /></div>
          </div>
        </div>
      </div>

      {/* SHOP BY CATEGORIES */}
      <section className="cat-section">
        <div className="container">
          <div className="sec-header">
            <div className="sec-title">Shop by Categories</div>
            <a href="#" className="view-all">All Categories <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px" }}></i></a>
          </div>
          <div className="cat-grid">
            {categories.map((cat, i) => (
              <div key={i} className="catbox">
                <div className="catbox-icon"><img src={cat.img} alt="" /></div>
                <h5>{cat.name}</h5>
                <span>{cat.count} items</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP SELLING / TRENDING / RECENTLY ADDED / TOP RATED */}
      <section>
        <div className="container">
          <div className="multicol">
            {multiCols.map((col, ci) => (
              <div key={ci}>
                <div className="coltitle">{col.title}</div>
                {col.items.map((item, ii) => (
                  <div key={ii} className="mprod">
                    <div className="mimg"><img src={item.img} alt="" /></div>
                    <div className="minfo">
                      <h6>{item.name}</h6>
                      <div className="pstars">★★★★☆ <span>(22)</span></div>
                      <div className="mbrand">{item.brand}</div>
                      <div>
                        <span className="mprice">{item.price}</span>
                        <span className="mpold">{item.old}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="promo-banner">
        <div className="banner-content">
          <h1>Stay home &amp; get your daily needs from our shop</h1>
          <p>Start Your Daily Shopping with <span >Prime Basket</span></p>
          <form className="subscribe" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
        <div className="banner-images">
          <img
            className="img-person"
            src="assets/banner-9-min.png"
            alt="delivery person with groceries"
            onError={(e) => {
              e.target.style.background = "rgba(0,0,0,0.05)";
              e.target.style.borderRadius = "8px";
              e.target.style.minHeight = "220px";
            }}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container">
          <div className="feat-grid">
            {[
              { img: "assets/icon-1.png", title: "Best prices & offers", sub: "Orders $50 or more" },
              { img: "assets/icon-2.png", title: "Free delivery", sub: "24/7 amazing services" },
              { img: "assets/icon-3.png", title: "Great daily deal", sub: "When you sign up" },
              { img: "assets/icon-4.png", title: "Wide assortment", sub: "Mega Discounts" },
              { img: "assets/icon-5.png", title: "Easy returns", sub: "Within 30 days" },
            ].map((f, i) => (
              <div key={i} className="feat-item">
                <div className="ficon"><img src={f.img} alt="" /></div>
                <div className="ftext">
                  <h5>{f.title}</h5>
                  <p>{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
