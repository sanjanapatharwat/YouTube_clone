import { useState } from "react";

function Sidebar() {
  const [selectedCategory, setSelectedCategory] = useState("Home");

  const categories = [
    { name: "Home", icon: "🏠" },
    { name: "Trending", icon: "🔥" },
    { name: "Subscriptions", icon: "🎬" },
    { name: "Library", icon: "📚" },
    { name: "Watch Later", icon: "⏰" },
    { name: "Liked Videos", icon: "👍" },
  ];

  const genres = [
    "Music",
    "Gaming",
    "Sports",
    "News",
    "Vlogs",
    "Education",
    "Technology",
    "Entertainment",
  ];

  return (
    <aside className="sidebar">
      <nav className="nav-primary">
        <h3 className="nav-title">Main</h3>
        {categories.map((category) => (
          <button
            key={category.name}
            className={`nav-item ${
              selectedCategory === category.name ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category.name)}
          >
            <span className="nav-icon">{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </nav>

      <hr className="sidebar-divider" />

      <nav className="nav-secondary">
        <h3 className="nav-title">Explore</h3>
        {genres.map((genre) => (
          <button key={genre} className="nav-item">
            <span>{genre}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
