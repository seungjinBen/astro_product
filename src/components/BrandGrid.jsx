import React from 'react';
import { BRANDS } from '../data/constants';

const BrandGrid = ({ onBrandClick }) => {
  const optimizeUrl = (url) => url?.replace('/upload/', '/upload/f_auto,q_auto,w_300/');
  return (
    <div className="brand-grid-container">
      {BRANDS.map((brand) => (
        <div
          key={brand.name}
          className="brand-logo-card"
          onClick={() => onBrandClick(brand.name)}
        >
          <img
            src={optimizeUrl(brand.img)}
            alt={brand.name}
            className="brand-logo-img"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
};

export default BrandGrid;