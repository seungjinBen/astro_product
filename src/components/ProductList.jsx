import React from 'react';

const ProductList = ({ products, onBack, title }) => {
  const optimizeUrl = (url) => url?.replace('/upload/', '/upload/f_auto,q_auto,w_300/');

  return (
    <div className="container">
      <div className="section-header">
        <button onClick={onBack} className="back-btn">← Back</button>
        <h2>{title}</h2>
        <div className="section-line"></div>
      </div>

      <div className="astro-grid">
        {products.map(p => (
          <div key={p.id} className="compact-card">
            <div className="card-img">
              <img src={optimizeUrl(p.imgUrl)} alt={p.name} loading="lazy"
              style={{ height: '220px', objectFit: 'contain' }}
              />
            </div>
            <div className="card-body">
              {/* 브랜드가 없으면 공백(&nbsp;) 처리하여 높이 유지 */}
              <span className="card-brand">{p.brand ? p.brand : '\u00A0'}</span>
              <h4 className="card-name">{p.name}</h4>

              <div className="card-footer">
                <span className="card-price">${p.price}</span>
                <div className="card-tags">
                  {p.tags.map((t, i) => (
                    <span key={i} className="tag-item">#{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;