
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  X,
  Sparkles,
} from 'lucide-react';
import './Shop.css';

const products = [
  {
    id: 1,
    name: 'Elegant Pink Top',
    category: 'Tops',
    season: 'Summer',
    price: 1800,
    oldPrice: 2200,
    newArrival: true,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700',
  },
  {
    id: 2,
    name: 'Classic Striped Top',
    category: 'T-Shirts',
    season: 'Summer',
    price: 2200,
    oldPrice: 2600,
    newArrival: true,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=700',
  },
  {
    id: 3,
    name: 'Elegant White Dress',
    category: 'Dresses',
    season: 'Summer',
    price: 2500,
    oldPrice: 3000,
    newArrival: true,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700',
  },
  {
    id: 4,
    name: 'Pink Casual Blouse',
    category: 'Tops',
    season: 'Summer',
    price: 1900,
    oldPrice: 2400,
    newArrival: true,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700',
  },
  {
    id: 5,
    name: 'Blue Summer Dress',
    category: 'Dresses',
    season: 'Summer',
    price: 2800,
    oldPrice: 3500,
    newArrival: true,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700',
  },
  {
    id: 6,
    name: 'Summer Fashion Top',
    category: 'Tops',
    season: 'Summer',
    price: 2100,
    oldPrice: 2500,
    newArrival: true,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700',
  },
  {
    id: 7,
    name: 'Elegant Winter Sweater',
    category: 'Cardigans',
    season: 'Winter',
    price: 2800,
    oldPrice: 3400,
    newArrival: true,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700',
  },
  {
    id: 8,
    name: 'Classic Winter Outfit',
    category: 'Winter T-Shirts',
    season: 'Winter',
    price: 3200,
    oldPrice: 3800,
    newArrival: true,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1548624313-0396c75e4e7e?w=700',
  },
  {
    id: 9,
    name: 'Elegant Winter Coat',
    category: 'Coats',
    season: 'Winter',
    price: 4500,
    oldPrice: 5200,
    newArrival: true,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700',
  },
  {
    id: 10,
    name: 'Stylish Winter Jacket',
    category: 'Jackets',
    season: 'Winter',
    price: 3800,
    oldPrice: 4500,
    newArrival: true,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700',
  },
  {
    id: 11,
    name: 'Warm Winter Fashion',
    category: 'Cardigans',
    season: 'Winter',
    price: 3000,
    oldPrice: 3600,
    newArrival: false,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700',
  },
  {
    id: 12,
    name: 'Winter Casual Style',
    category: 'Hoodies',
    season: 'Winter',
    price: 2600,
    oldPrice: 3200,
    newArrival: false,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700',
  },
  {
    id: 13,
    name: 'Summer Everyday Pants',
    category: 'Pants',
    season: 'Summer',
    price: 2400,
    oldPrice: 2900,
    newArrival: false,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=700',
  },
  {
    id: 14,
    name: 'Elegant Summer Skirt',
    category: 'Skirts',
    season: 'Summer',
    price: 2300,
    oldPrice: 2800,
    newArrival: false,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700',
  },
  {
    id: 15,
    name: 'Summer Co-ord Set',
    category: 'Co-ord Sets',
    season: 'Summer',
    price: 3200,
    oldPrice: 3900,
    newArrival: false,
    sale: false,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700',
  },
  {
    id: 16,
    name: 'Winter Casual Pants',
    category: 'Pants',
    season: 'Winter',
    price: 2900,
    oldPrice: 3500,
    newArrival: false,
    sale: true,
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=700',
  },
];

const summerCategories = [
  'T-Shirts',
  'Tops',
  'Pants',
  'Dresses',
  'Skirts',
  'Co-ord Sets',
];

const winterCategories = [
  'Cardigans',
  'Winter T-Shirts',
  'Pants',
  'Jackets',
  'Coats',
  'Hoodies',
];

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSeason = searchParams.get('season') || 'All';
  const initialCategory = searchParams.get('category') || 'All';
  const initialNewArrival = searchParams.get('newArrival') === 'true';
  const initialSale = searchParams.get('sale') === 'true';
  const initialProduct = searchParams.get('product');

  const [season, setSeason] = useState(initialSeason);
  const [category, setCategory] = useState(initialCategory);
  const [newArrival, setNewArrival] = useState(initialNewArrival);
  const [saleOnly, setSaleOnly] = useState(initialSale);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  const categories =
    season === 'Winter'
      ? winterCategories
      : season === 'Summer'
        ? summerCategories
        : [...new Set([...summerCategories, ...winterCategories])];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (initialProduct) {
      result = result.filter(
        (product) => product.id === Number(initialProduct)
      );
    }

    if (season !== 'All') {
      result = result.filter((product) => product.season === season);
    }

    if (category !== 'All') {
      result = result.filter((product) => product.category === category);
    }

    if (newArrival) {
      result = result.filter((product) => product.newArrival);
    }

    if (saleOnly) {
      result = result.filter((product) => product.sale);
    }

    if (search.trim()) {
      const searchText = search.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText) ||
          product.category.toLowerCase().includes(searchText) ||
          product.season.toLowerCase().includes(searchText)
      );
    }

    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [season, category, newArrival, saleOnly, search, sort, initialProduct]);

  function updateFilters(nextSeason, nextCategory, nextNewArrival, nextSale) {
    setSeason(nextSeason);
    setCategory(nextCategory);
    setNewArrival(nextNewArrival);
    setSaleOnly(nextSale);

    const params = new URLSearchParams();

    if (nextSeason !== 'All') params.set('season', nextSeason);
    if (nextCategory !== 'All') params.set('category', nextCategory);
    if (nextNewArrival) params.set('newArrival', 'true');
    if (nextSale) params.set('sale', 'true');

    setSearchParams(params);
  }

  function clearFilters() {
    setSeason('All');
    setCategory('All');
    setNewArrival(false);
    setSaleOnly(false);
    setSearch('');
    setSort('featured');
    setSearchParams({});
  }

  return (
    <main className="monal-shop">

      {/* SHOP HERO */}

      <section className="shop-hero">
        <div className="shop-hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600"
            alt="Himalayan Monal women's fashion collection"
          />
        </div>

        <div className="shop-hero-content">
          <p className="home-eyebrow">HIMALAYAN MONAL INTERNATIONAL</p>
          <h1>
            Find Your
            <br />
            Perfect Style.
          </h1>
          <p>
            Discover beautiful women's fashion for every season,
            every occasion and every version of you.
          </p>

          <Link to="/shop" className="fashion-button">
            EXPLORE COLLECTION <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* COLLECTION INTRO */}

      <section className="shop-intro">
        <p className="home-eyebrow">OUR FASHION COLLECTIONS</p>
        <h2>Shop Your Style</h2>
        <p>
          From fresh summer looks to cosy winter essentials,
          discover styles made to feel beautiful and comfortable.
        </p>
      </section>

      {/* SEASON FILTERS */}

      <section className="shop-season-cards">
        <button
          className={`shop-season-card summer-card ${
            season === 'Summer' ? 'selected' : ''
          }`}
          onClick={() => updateFilters('Summer', 'All', false, false)}
        >
          <span>LIGHT & EFFORTLESS</span>
          <h2>Summer Collection</h2>
          <p>Fresh styles for sunny days and special moments.</p>
          <strong>SHOP SUMMER <ArrowRight size={16} /></strong>
        </button>

        <button
          className={`shop-season-card winter-card ${
            season === 'Winter' ? 'selected' : ''
          }`}
          onClick={() => updateFilters('Winter', 'All', false, false)}
        >
          <span>WARM & TIMELESS</span>
          <h2>Winter Collection</h2>
          <p>Comfortable layers and elegant winter essentials.</p>
          <strong>SHOP WINTER <ArrowRight size={16} /></strong>
        </button>
      </section>

      {/* CATEGORY FILTERS */}

      <section className="shop-category-section">
        <div className="shop-category-heading">
          <div>
            <p className="home-eyebrow">EXPLORE BY CATEGORY</p>
            <h2>{season === 'All' ? 'All Categories' : `${season} Categories`}</h2>
          </div>

          <button
            className="category-reset"
            onClick={() => updateFilters('All', 'All', false, false)}
          >
            View All <ArrowRight size={15} />
          </button>
        </div>

        <div className="shop-category-list">
          <button
            className={category === 'All' ? 'active' : ''}
            onClick={() => updateFilters(season, 'All', newArrival, saleOnly)}
          >
            All Collections
          </button>

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => updateFilters(season, item, newArrival, saleOnly)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="shop-products-section">
        <div className="shop-products-heading">
          <div>
            <p className="home-eyebrow">HIMALAYAN MONAL EDIT</p>
            <h2>
              {saleOnly
                ? 'Sale & Offers'
                : newArrival
                  ? 'New Arrivals'
                  : category !== 'All'
                    ? category
                    : season !== 'All'
                      ? `${season} Collection`
                      : 'All Collections'}
            </h2>
            <p>{filteredProducts.length} beautiful styles to explore</p>
          </div>

          <div className="shop-toolbar">
            <label className="shop-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search fashion..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <label className="shop-sort">
              <SlidersHorizontal size={16} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className="shop-feature-filters">
          <button
            className={newArrival ? 'active' : ''}
            onClick={() => updateFilters(season, category, !newArrival, saleOnly)}
          >
            <Sparkles size={15} /> New Arrivals
          </button>

          <button
            className={saleOnly ? 'active' : ''}
            onClick={() => updateFilters(season, category, newArrival, !saleOnly)}
          >
            Sale & Offers
          </button>

          {(season !== 'All' || category !== 'All' || newArrival || saleOnly || search) && (
            <button className="clear-shop-filters" onClick={clearFilters}>
              <X size={15} /> Clear Filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="shop-product-grid">
            {filteredProducts.map((product) => (
              <Link
                to={`/product/${product.id}`}
                className="shop-product-card"
                key={product.id}
              >
                <div className="shop-product-image">
                  <img src={product.image} alt={product.name} />

                  {product.newArrival && (
                    <span className="product-new-label">NEW</span>
                  )}

                  {product.sale && (
                    <span className="product-sale-label">SALE</span>
                  )}

                  <span className="product-quick-view">
                    VIEW PRODUCT <ArrowRight size={14} />
                  </span>
                </div>

                <div className="shop-product-info">
                  <p>{product.season} / {product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="shop-product-price">
                    <strong>Rs. {product.price.toLocaleString()}</strong>
                    {product.sale && (
                      <del>Rs. {product.oldPrice.toLocaleString()}</del>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="shop-empty-state">
            <h3>No products found</h3>
            <p>Try another category or search for a different style.</p>
            <button onClick={clearFilters}>View All Collections</button>
          </div>
        )}
      </section>

      {/* SHOP BANNER */}

      <section className="shop-brand-banner">
        <p className="home-eyebrow">HIMALAYAN MONAL INTERNATIONAL</p>
        <h2>Style That Feels Like You.</h2>
        <p>
          Fashion, comfort and confidence — beautifully brought together.
        </p>
        <Link to="/" className="brand-outline-button">
          BACK TO HOME <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}

export default Shop;
