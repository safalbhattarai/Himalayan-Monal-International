
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import './Shop.css';

const collections = [
  {
    name: 'Elegant Dresses',
    category: 'Dresses',
    price: 'Rs. 2,499',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    tag: 'BESTSELLER',
  },
  {
    name: 'Everyday Chic',
    category: 'Tops',
    price: 'Rs. 1,499',
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800',
    tag: 'NEW',
  },
  {
    name: 'Modern Denim',
    category: 'Jeans',
    price: 'Rs. 2,199',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800',
    tag: 'TRENDING',
  },
  {
    name: 'Classic Blazer',
    category: 'Outerwear',
    price: 'Rs. 3,499',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
    tag: 'NEW',
  },
  {
    name: 'Summer Essentials',
    category: 'Tops',
    price: 'Rs. 1,299',
    image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800',
    tag: 'POPULAR',
  },
  {
    name: 'Timeless Style',
    category: 'Dresses',
    price: 'Rs. 2,799',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800',
    tag: 'EXCLUSIVE',
  },
];

function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('Featured');

  const categories = ['All', 'Dresses', 'Tops', 'Jeans', 'Outerwear'];

  const filteredProducts = collections.filter((product) =>
    activeCategory === 'All' || product.category === activeCategory
  );

  const products = [...filteredProducts];

  if (sort === 'Name') {
    products.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <main className="shop-page">

      {/* Collection Hero */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-eyebrow">
            HIMALAYAN MONAL INTERNATIONAL
          </span>

          <h1>
            Discover Your
            <br />
            <em>Signature Style.</em>
          </h1>

          <p>
            Beautifully curated women's fashion for
            every moment, every mood and every season.
          </p>

          <a href="#collection" className="shop-hero-btn">
            EXPLORE COLLECTION
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="shop-categories">
        <div className="shop-section-heading">
          <span>CURATED FOR YOU</span>
          <h2>Shop by Category</h2>
        </div>

        <div className="shop-category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'shop-category active'
                  : 'shop-category'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="shop-collection" id="collection">
        <div className="shop-toolbar">
          <div>
            <h2>Our Collection</h2>
            <p>{products.length} styles to explore</p>
          </div>

          <div className="shop-sort">
            <SlidersHorizontal size={16} />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="Featured">Featured</option>
              <option value="Name">Name A–Z</option>
            </select>
          </div>
        </div>

        <div className="shop-product-grid">
          {products.map((product, index) => (
            <article className="shop-product-card" key={index}>
              <div className="shop-product-image">
                <img src={product.image} alt={product.name} />

                <span className="shop-product-tag">
                  {product.tag}
                </span>

                <button
                  className="shop-bag-btn"
                  aria-label={`Shop ${product.name}`}
                  onClick={() => alert('Product details coming soon!')}
                >
                  <ShoppingBag size={19} />
                </button>
              </div>

              <div className="shop-product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Brand Banner */}
      <section className="shop-brand-banner">
        <span>THE ART OF EVERYDAY ELEGANCE</span>
        <h2>Wear What Makes You <em>Beautiful.</em></h2>
        <p>Discover fashion that celebrates your individuality.</p>
        <Link to="/contact">GET IN TOUCH</Link>
      </section>

    </main>
  );
}

export default Shop;
