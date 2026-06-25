import { useState } from "react";

function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      console.log("Searching for:", query);
      // In a real app, you would fetch videos based on the query
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
              <path fill="#FF0000" d="M23.6 7.2a2.8 2.8 0 0 0-1.9-1.9C19.5 4.8 12 4.8 12 4.8s-7.5 0-9.7.5A2.8 2.8 0 0 0 .4 7.2 29.6 29.6 0 0 0 0 12a29.6 29.6 0 0 0 .4 4.8 2.8 2.8 0 0 0 1.9 1.9c2.2.5 9.7.5 9.7.5s7.5 0 9.7-.5a2.8 2.8 0 0 0 1.9-1.9A29.6 29.6 0 0 0 24 12a29.6 29.6 0 0 0-.4-4.8Zm-14.9 9.1V7.6l6.8 4.4-6.8 4.3Z" />
            </svg>
          </span>
          <span className="logo-text">MyTube</span>
        </div>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
        </form>

        <div className="header-icons">
          <button className="icon-btn">🎬</button>
          <button className="icon-btn">🔔</button>
          <button className="icon-btn">👤</button>
        </div>
      </div>
    </header>
  );
}

export default SearchBar;
