
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';

const products = [
  {
    id: 1,
    name: 'Classic Beige Jacket',
    category: 'Women',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700'
  },
  {
    id: 2,
    name: 'Premium Winter Coat',
    category: 'Women',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700'
  },
  {
    id: 3,
    name: 'Casual Fashion Shirt',
    category: 'Women',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=700'
  },
  {
    id: 4,
    name: 'Elegant Summer Outfit',
    category: 'Women',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700'
  }
];

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">HIMALAYAN MONAL INTERNATIONAL</p>
          <h1>
            STYLE THAT
            <br />
            DEFINES YOU.
          </h1>
          <p>
            Discover elegant women's fashion, premium clothing
            and beautiful styles for every occasion.
          </p>
          <Link to="/shop" className="primary-btn">
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>

      <section className="categories section">
        <div className="section-heading">
          <p className="eyebrow">DISCOVER YOUR STYLE</p>
          <h2>Women's Collection</h2>
          <p>Explore fashion designed for every woman.</p>
        </div>

        <div className="category-grid">
          <Link to="/shop" className="category-card women-category">
            <span>WOMEN'S FASHION</span>
          </Link>
          <Link to="/shop" className="category-card women-category">
            <span>NEW ARRIVALS</span>
          </Link>
        </div>
      </section>

      <section className="section products-section">
        <div className="section-heading">
          <p className="eyebrow">HANDPICKED FOR YOU</p>
          <h2>Featured Products</h2>
          <p>Explore our latest women's fashion selections.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="center-button">
          <Link to="/shop" className="outline-btn">
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </section>

      <section className="about-banner">
        <p className="eyebrow">OUR STORY</p>
        <h2>Fashion With Identity</h2>
        <p>
          Himalayan Monal International brings together
          quality, comfort and modern women's fashion.
        </p>
        <Link to="/about" className="primary-btn">
          KNOW MORE
        </Link>
      </section>
    </main>
  );
}

export default Home;
