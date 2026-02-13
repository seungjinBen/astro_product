import React, { useState, useEffect } from 'react';
import productData from '../data/products.json';

const Header = ({ searchTerm, setSearchTerm, onLogoClick }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = productData
        .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                     (p.tags && p.tags.some(t => t.includes(searchTerm))))
        .slice(0, 8);
      setSuggestions(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  }, [searchTerm]);

  return (
    <header className="astro-header">
      <div className="header-container">
        <h1 className="astro-logo" onClick={onLogoClick}>ASTRO <span>TILE</span></h1>

        <div className="search-area">
          <div className="header-search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products or #tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => searchTerm.length > 0 && setShowDropdown(true)}
              // 포커스 아웃 시 드롭다운 닫기 (약간의 지연시간 필요)
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            />
          </div>

          {showDropdown && suggestions.length > 0 && (
            <ul className="search-dropdown">
              {suggestions.map((item) => (
                <li
                  key={item.id}
                  onMouseDown={() => {
                    setSearchTerm(item.name);
                    setShowDropdown(false);
                  }}
                >
                  <span className="sugg-name">{item.name}</span>
                  <span className="sugg-tag">{item.tags && item.tags[0] ? `#${item.tags[0]}` : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;