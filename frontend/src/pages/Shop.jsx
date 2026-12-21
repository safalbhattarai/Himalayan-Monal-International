
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowRight } from 'lucide-react';
import './Shop.css';

const products = [
  {
    id: 1,
    name: 'Elegant Beige Winter Coat',
    category: 'Outerwear',
    season: 'Winter',
    price: 5500,
    oldPrice: 6500,
    tag: 'BEST SELLER',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800',
  },
  {
    id: 2,
    name: 'Classic Chic Blazer',
    category: 'Outerwear',
    season: 'Winter',
    price: 4200,
    oldPrice: null,
    tag: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
  },
  {
    id: 3,
    name: 'Elegant Summer Dress',
    category: 'Dresses',
    season: 'Summer',
    price: 3500,
    oldPrice: 4200,
    tag: 'SALE',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
  },
  {
    id: 4,
    name: 'Premium Casual Outfit',
    category: 'Tops',
    season: 'Summer',
    price: 2800,
    oldPrice: null,
    tag: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800',
  },
  {
    id: 5,
    name: 'Soft Luxury Knitwear',
    category: 'Knitwear',
    season: 'Winter',
    price: 3200,
    oldPrice: null,
    tag: 'POPULAR',
    image:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
  },
  {
    id: 6,
    name: 'Modern Everyday Fashion',
    category: 'Tops',
    season: 'Summer',
    price: 2400,
    oldPrice: null,
    tag: 'NEW ARRIVAL',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
  },
  {
    id: 7,
    name: 'Premium Ladies Jacket',
    category: 'Outerwear',
    season: 'Winter',
    price: 4800,
    oldPrice: 5600,
    tag: 'SALE',
    image:
      'https://images.unsplash.com/photo-1548624149-f2b9b6e4a6dc?w=800',
  },
  {
    id: 8,
    name: 'Chic Summer Collection',
    category: 'Dresses',
    season: 'Summer',
    price: 3900,
    oldPrice: null,
    tag: 'POPULAR',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800',
  },
];

const categories = [
  'All Collection',
  'Dresses',
  'Tops',
  'Outerwear',
  'Knitwear',
];

function Shop() {
  const [category, setCategory] = useState('All Collection');
  const [season, setSeason] = useState('All Seasons');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState('10000');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== 'All Collection') {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (season !== 'All Seasons') {
      result = result.filter(
        (product) => product.season === season
      );
    }

    if (search.trim()) {
      const searchTerm = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm)
      );
    }

    result = result.filter(
      (product) => product.price <= Number(maxPrice)
    );

    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === 'newest') {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [category, season, search, sort, maxPrice]);

  const resetFilters = () => {
    setCategory('All Collection');
    setSeason('All Seasons');
    setSearch('');
    setSort('featured');
    setMaxPrice('10000');
  };

  return (
    <main className="hmi-shop-page">

      {/* SHOP HERO */}
      <section className="hmi-shop-hero">
        <div className="hmi-shop-hero-content">
          <span className="hmi-shop-eyebrow">
            HIMALAYAN MONAL INTERNATIONAL
          </span>

          <h1>
            Discover Your
            <br />
            <em>Style. Your Story.</em>
          </h1>

          <p>
            Explore elegant women’s fashion for every season,
            every occasion, and every beautiful moment.
          </p>

          <a href="#hmi-collection" className="hmi-shop-hero-btn">
            EXPLORE COLLECTION
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="hmi-shop-categories">
        <div className="hmi-shop-section-heading">
          <span>FIND YOUR FAVOURITE</span>
          <h2>Shop By Collection</h2>
          <p>
            Timeless pieces and fresh styles made for your wardrobe.
          </p>
        </div>

        <div className="hmi-shop-category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? 'hmi-shop-category active'
                  : 'hmi-shop-category'
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* COLLECTION */}
      <section className="hmi-shop-collection" id="hmi-collection">

        <div className="hmi-shop-toolbar">
          <div>
            <span className="hmi-shop-small-label">
              OUR FASHION EDIT
            </span>

            <h2>Shop All Collection</h2>

            <p>
              Showing {filteredProducts.length} beautiful styles
            </p>
          </div>

          <div className="hmi-shop-toolbar-actions">

            <div className="hmi-shop-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search fashion..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>

            <button
              className="hmi-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={17} />
              Filters
            </button>

            <div className="hmi-shop-sort">
              <label htmlFor="hmi-sort">Sort:</label>

              <select
                id="hmi-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* FILTER PANEL */}
        {showFilters && (
          <div className="hmi-shop-filter-panel">

            <div className="hmi-filter-field">
              <label htmlFor="hmi-season">Season</label>

              <select
                id="hmi-season"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
              >
                <option value="All Seasons">All Seasons</option>
                <option value="Summer">Summer</option>
                <option value="Winter">Winter</option>
              </select>
            </div>

            <div className="hmi-filter-field">
              <label htmlFor="hmi-price">Maximum Price (NPR)</label>

              <select
                id="hmi-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              >
                <option value="10000">All Prices</option>
                <option value="2500">Up to Rs. 2,500</option>
                <option value="3500">Up to Rs. 3,500</option>
                <option value="5000">Up to Rs. 5,000</option>
              </select>
            </div>

            <button
              className="hmi-reset-filters"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="hmi-shop-product-grid">
            {filteredProducts.map((product) => (
              <article
                className="hmi-shop-product-card"
                key={product.id}
              >
                <Link
                  to={`/product/${product.id}`}
                  className="hmi-shop-product-link"
                >
                  <div className="hmi-shop-product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {product.tag && (
                      <span className="hmi-shop-product-tag">
                        {product.tag}
                      </span>
                    )}

                    <span className="hmi-product-view">
                      VIEW PRODUCT
                      <ArrowRight size={15} />
                    </span>
                  </div>

                  <div className="hmi-shop-product-info">
                    <span className="hmi-product-category">
                      {product.category} · {product.season}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="hmi-product-price">
                      <span>
                        Rs. {product.price.toLocaleString('en-IN')}
                      </span>

                      {product.oldPrice && (
                        <del>
                          Rs. {product.oldPrice.toLocaleString('en-IN')}
                        </del>
                      )}
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="hmi-shop-empty">
            <h3>No products found</h3>
            <p>Try another search or change your filters.</p>

            <button onClick={resetFilters}>
              Clear All Filters
            </button>
          </div>
        )}
      </section>

      {/* BRAND BANNER */}
      <section className="hmi-shop-brand-banner">
        <span>HIMALAYAN MONAL INTERNATIONAL</span>

        <h2>
          Elegance in Every
          <br />
          <em>Season.</em>
        </h2>

        <p>
          Beautiful fashion. Comfortable styles.
          Confidence in every outfit.
        </p>

        <Link to="/about">
          DISCOVER OUR STORY
          <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default Shop;
