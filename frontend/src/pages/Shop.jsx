
import ProductCard from '../components/ProductCard.jsx';

const products = [
  {
    id: 1,
    name: 'Classic Beige Jacket',
    category: 'Men',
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
    category: 'Men',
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

function Shop() {
  return (
    <section className="section shop-page">
      <div className="section-heading">
        <p className="eyebrow">EXPLORE OUR COLLECTION</p>
        <h1>Our Products</h1>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Shop;
