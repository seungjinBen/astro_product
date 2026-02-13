import React from 'react';
import { CATEGORIES } from '../data/constants';

const CategoryGrid = ({ onCategoryClick }) => {
  const optimizeUrl = (url) => url?.replace('/upload/', '/upload/f_auto,q_auto,w_300/');

return (
    <section className="category-section">
      <div className="category-grid">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="category-item"
            onClick={() => onCategoryClick(cat.id)}
            style={{ backgroundImage: `url(${optimizeUrl(cat.img)})` }}
          >
            <div className="category-overlay"></div>
            <span className="category-text">{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;