
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="product-tag">NEW</span>
      </Link>

      <div className="product-info">
        <p>{product.category}</p>

        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="product-bottom">
          <span>Rs. {product.price.toLocaleString('en-IN')}</span>

          <Link
            to={`/product/${product.id}`}
            className="product-icon"
          >
            <ShoppingBag size={19} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
