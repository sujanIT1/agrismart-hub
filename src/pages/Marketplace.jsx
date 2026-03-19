import { useState, useMemo } from "react";
import { products, categories } from "../data/marketData";
import "./Marketplace.css";

function StarRating({ rating }) {
  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} className={s <= Math.round(rating) ? "star filled" : "star"}>★</span>
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

function ProductCard({ product, onContact }) {
  const [contacted, setContacted] = useState(false);

  const handleContact = () => {
    setContacted(true);
    setTimeout(() => setContacted(false), 2500);
    onContact(product);
  };

  return (
    <div className="product-card">
      {/* Badge */}
      {product.badge && (
        <span
          className="product-badge"
          style={{ background: product.badgeColor || "#2d6a4f" }}
        >
          {product.badge}
        </span>
      )}

      {/* Emoji thumbnail */}
      <div className="product-thumb">{product.emoji}</div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <StarRating rating={product.rating} />
        <p className="product-reviews">{product.reviews} reviews</p>

        <div className="product-meta">
          <span className="meta-item">📦 {product.available} available</span>
          <span className="meta-item">👤 {product.seller}</span>
        </div>
      </div>

      <div className="product-footer">
        <div className="product-price">
          <span className="price-label">Price</span>
          <span className="price-value">
            ₹{product.price.toLocaleString()}
            <span className="price-unit">/{product.unit}</span>
          </span>
        </div>
        <button
          className={`btn contact-btn ${contacted ? "contacted" : ""}`}
          onClick={handleContact}
        >
          {contacted ? "✓ Request Sent!" : "Contact Seller"}
        </button>
      </div>
    </div>
  );
}

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch]                 = useState("");
  const [sortBy, setSortBy]                 = useState("default");
  const [toastMsg, setToastMsg]             = useState("");

  const filtered = useMemo(() => {
    let list = products;

    if (activeCategory !== "All")
      list = list.filter(p => p.category === activeCategory);

    if (search.trim())
      list = list.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );

    if (sortBy === "price-asc")  list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating")     list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, search, sortBy]);

  const handleContact = (product) => {
    setToastMsg(`Enquiry sent for "${product.name}" to ${product.seller}!`);
    setTimeout(() => setToastMsg(""), 3000);
  };

  return (
    <div className="marketplace-page">
      {/* Header */}
      <div className="market-header">
        <div className="container">
          <h1 className="section-title">🛒 Marketplace</h1>
          <p className="section-subtitle">
            Browse fresh produce, grains, fruits, and farming supplies direct from local farmers.
          </p>

          {/* Search + Sort */}
          <div className="market-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className="clear-search" onClick={() => setSearch("")}>✕</button>
              )}
            </div>
            <div className="select-wrapper sort-wrapper">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container market-body">
        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="result-count">
          Showing <strong>{filtered.length}</strong> of {products.length} products
          {activeCategory !== "All" ? ` in "${activeCategory}"` : ""}
          {search ? ` matching "${search}"` : ""}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="products-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onContact={handleContact} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <span>🌾</span>
            <p>No products found. Try a different search or category.</p>
            <button
              className="btn btn-outline"
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      {toastMsg && (
        <div className="toast">
          <span>✅</span> {toastMsg}
        </div>
      )}
    </div>
  );
}
