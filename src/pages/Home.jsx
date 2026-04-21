import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const trendingCategories = [
    { name: 'Architecture', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&auto=format' },
    { name: 'Nature', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format' },
    { name: 'Street Art', img: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?q=80&w=400&auto=format' },
    { name: 'Portraits', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400&auto=format' }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-badge">Curated by World-Class Photographers</div>
        <h1 className="hero-title">Elevate Your Visual Storytelling</h1>
        <p className="hero-subtitle">
          Unleash the power of high-resolution imagery. Discover over 3 million 
          free high-resolution photos brought to you by the world's most generous 
          community of photographers.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/gallery')}>
            Explore Collections
          </button>
          <button className="btn-secondary" onClick={() => navigate('/search')}>
            Search Anything
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-item">
          <h2>3.2M+</h2>
          <p>High-Res Photos</p>
        </div>
        <div className="stat-item">
          <h2>250k+</h2>
          <p>Global Creators</p>
        </div>
        <div className="stat-item">
          <h2>10B+</h2>
          <p>Monthly Views</p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="featured-categories">
        <div className="section-header">
          <h2>Trending Categories</h2>
          <p>Hand-picked inspiration for your next project</p>
        </div>
        <div className="category-grid">
          {trendingCategories.map((cat, i) => (
            <div key={i} className="category-card" onClick={() => navigate('/gallery')}>
              <img src={cat.img} alt={cat.name} />
              <div className="category-label">{cat.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="feature-card">
          <div className="feature-icon">
            <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png" alt="Sparkles" />
          </div>
          <h3>HD Quality</h3>
          <p>Every photo is hand-selected and of the highest possible resolution.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Globe%20with%20meridians/3D/globe_with_meridians_3d.png" alt="Global" />
          </div>
          <h3>Global Community</h3>
          <p>Join a community of millions of creators from around the world.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Rocket/3D/rocket_3d.png" alt="Rocket" />
          </div>
          <h3>Instant Access</h3>
          <p>Download and use any image immediately for your commercial or personal projects.</p>
        </div>
      </section>

    </div>
  );
};

export default Home;


