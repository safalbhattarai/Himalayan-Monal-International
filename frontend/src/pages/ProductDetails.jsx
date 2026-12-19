
import { useParams, Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Classic Beige Jacket',
    category: 'Men',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900',
    description: 'A stylish jacket designed for comfort and everyday fashion.'
  },
  {
    id: 2,
    name: 'Premium Winter Coat',
    category: 'Women',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900',
    description: 'An elegant winter outfit with a premium look.'
  },
  {
    id: 3,
    name: 'Casual Fashion Shirt',
    category: 'Men',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900',
    description: 'A comfortable shirt for casual occasions.'
  },
  {
    id: 4,
    name: 'Elegant Summer Outfit',
    category: 'Women',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
    description: 'A fashionable outfit for your everyday style.'
  }
];

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="content-page">
        <h1>Product not found</h1>
        <Link to="/shop">Return to shop</Link>
      </div>
    );
  }

  return (
    <section className="product-details">
      <img src={product.image} alt={product.name} />

      <div className="details-info">
        <p className="eyebrow">{product.category} COLLECTION</p>
        <h1>{product.name}</h1>
        <h2>Rs. {product.price.toLocaleString('en-IN')}</h2>
        <p>{product.description}</p>

        <p>Available sizes: S, M, L, XL</p>

        <button className="primary-btn" disabled>
          SHOPPING CART COMING SOON
        </button>
      </div>
    </section>
  );
}

export default ProductDetails;
