import "./Home.css";

const stats = [
  { value: "500+", label: "Crop varieties covered" },
  { value: "12",   label: "Growing seasons mapped" },
  { value: "98%",  label: "Farmer satisfaction" },
  { value: "Free", label: "Always & forever" },
];

const features = [
  {
    icon: "🌱",
    title: "Smart Crop Suggestions",
    desc: "Get fertilizer recommendations and planting advice tailored to your crop and season.",
  },
  {
    icon: "🛒",
    title: "Local Marketplace",
    desc: "Browse and list fresh produce, seeds, and farming supplies in your community.",
  },
  {
    icon: "📊",
    title: "Season Planner",
    desc: "Plan your planting calendar based on regional climate and crop cycle data.",
  },
];

export default function Home({ navigate }) {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="container hero-content">
          <span className="hero-badge">🌿 Built for farmers, by farmers</span>
          <h1 className="hero-title">
            Smarter Farming<br />
            <span className="hero-title-accent">Starts Here</span>
          </h1>
          <p className="hero-desc">
            AgriSmart Hub gives you crop guidance, fertilizer advice, and a marketplace
            — all in one beginner-friendly platform. Grow more, waste less.
          </p>
          <div className="hero-actions">
            <button className="btn btn-gold" onClick={() => navigate("crops")}>
              🌱 Get Crop Advice
            </button>
            <button className="btn btn-outline hero-outline-btn" onClick={() => navigate("market")}>
              🛒 Browse Market
            </button>
          </div>
        </div>
        <div className="hero-art">🌾</div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {stats.map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: "center" }}>Everything you need to grow</h2>
          <p className="section-subtitle" style={{ textAlign: "center" }}>
            Simple tools designed for farmers at every level of experience.
          </p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Ready to grow smarter?</h2>
            <p>Start with our free crop suggestion tool — no sign-up required.</p>
          </div>
          <button className="btn btn-gold" onClick={() => navigate("crops")}>
            Try Crop Suggestions →
          </button>
        </div>
      </section>
    </div>
  );
}
