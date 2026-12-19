
import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import './Home.css';

const summerCategories = [
  {
    name: 'T-Shirts',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
  },
  {
    name: 'Tops',
    image:
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=400',
  },
  {
    name: 'Pants',
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=400',
  },
  {
    name: 'Dresses',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400',
  },
  {
    name: 'Skirts',
    image:
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400',
  },
  {
    name: 'Co-ord Sets',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
  },
];

const winterCategories = [
  {
    name: 'Cardigans',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
  },
  {
    name: 'Winter T-Shirts',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
  },
  {
    name: 'Pants',
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=400',
  },
  {
    name: 'Jackets',
    image:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400',
  },
  {
    name: 'Coats',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400',
  },
  {
    name: 'Hoodies',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
  },
];

const newArrivals = {
  Summer: [
    {
      id: 1,
      name: 'Elegant Pink Top',
      category: 'Summer Tops',
      price: 1800,
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
    },
    {
      id: 2,
      name: 'Classic Striped Top',
      category: 'Summer Collection',
      price: 2200,
      image:
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600',
    },
    {
      id: 3,
      name: 'Elegant White Outfit',
      category: 'Summer Collection',
      price: 2500,
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600',
    },
    {
      id: 4,
      name: 'Pink Casual Blouse',
      category: 'Summer Tops',
      price: 1900,
      image:
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600',
    },
    {
      id: 5,
      name: 'Blue Summer Dress',
      category: 'Summer Dresses',
      price: 2800,
      image:
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    },
    {
      id: 6,
      name: 'Summer Fashion Top',
      category: 'Summer Collection',
      price: 2100,
      image:
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600',
    },
  ],

  Winter: [
    {
      id: 7,
      name: 'Elegant Winter Sweater',
      category: 'Winter Collection',
      price: 2800,
      image:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600',
    },
    {
      id: 8,
      name: 'Classic Winter Outfit',
      category: 'Winter Collection',
      price: 3200,
      image:
        'https://images.unsplash.com/photo-1548624313-0396c75e4e7e?w=600',
    },
    {
      id: 9,
      name: 'Elegant Winter Coat',
      category: 'Winter Coats',
      price: 4500,
      image:
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600',
    },
    {
      id: 10,
      name: 'Stylish Winter Jacket',
      category: 'Winter Jackets',
      price: 3800,
      image:
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600',
    },
    {
      id: 11,
      name: 'Warm Winter Fashion',
      category: 'Winter Collection',
      price: 3000,
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
    },
    {
      id: 12,
      name: 'Winter Casual Style',
      category: 'Winter Collection',
      price: 2600,
      image:
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600',
    },
  ],
};

function SeasonPanel({ season, categories, image, subtitle }) {
  return (
    <div className={`season-panel ${season.toLowerCase()}-panel`}>
      <div className="season-panel-info">
        <h2>{season} Collection</h2>
        <p>{subtitle}</p>

        <Link
          to={`/shop?season=${season}`}
          className="season-shop-button"
        >
          SHOP {season.toUpperCase()} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="season-panel-model">
        <img src={image} alt={`${season} women's fashion`} />
      </div>

      <div className="season-mini-categories">
        {categories.map((category) => (
          <Link
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            key={category.name}
            className="mini-category"
          >
            <div className="mini-category-image">
              <img src={category.image} alt={category.name} />
            </div>
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Home() {
  const [selectedSeason, setSelectedSeason] = useState('Summer');

  const currentArrivals = newArrivals[selectedSeason];

  return (
    <main className="fashion-home">

      {/* HERO BANNER */}

      <section className="fashion-hero">
        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800"
            alt="Women's elegant fashion collection"
          />
        </div>

        <div className="fashion-hero-content">
          <p className="home-eyebrow">
            HIMALAYAN MONAL INTERNATIONAL
          </p>

          <h1>
            YOUR STYLE.
            <br />
            YOUR SEASON.
          </h1>

          <p>
            Discover elegant, modern and timeless women’s fashion.
            <br />
            Find your favourite looks for every season and every occasion.
          </p>

          <Link to="/shop" className="fashion-button">
            SHOP COLLECTION <ArrowRight size={17} />
          </Link>
        </div>

        <div className="hero-side-text">
          Fashion
          <br />
          for Everyone
        </div>
      </section>

      {/* SEASON INTRO */}

      <section className="season-intro">
        <div className="intro-line">
          <span></span>
          <p className="home-eyebrow">FASHION FOR EVERY SEASON</p>
          <span></span>
        </div>

        <h2>Discover Your Style</h2>

        <p>
          Explore carefully selected styles for warm days,
          chilly evenings and everything in between.
        </p>
      </section>

      {/* SUMMER AND WINTER */}

      <section className="season-panels">
        <SeasonPanel
          season="Summer"
          subtitle="Light, fresh and effortless styles for warmer days."
          image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700"
          categories={summerCategories}
        />

        <SeasonPanel
          season="Winter"
          subtitle="Layer up in elegant, comfortable and timeless winter styles."
          image="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
          categories={winterCategories}
        />
      </section>

      {/* NEW ARRIVALS */}

      <section className="new-arrivals-section">

        <div className="arrivals-intro">
          <p className="home-eyebrow">JUST ARRIVED</p>

          <h2>New Arrivals</h2>

          <p>
            Refresh your wardrobe with our latest
            {` ${selectedSeason.toLowerCase()} `}
            styles.
          </p>

          <Link
            to={`/shop?season=${selectedSeason}&newArrival=true`}
            className="fashion-button"
          >
            SHOP NEW ARRIVALS <ArrowRight size={16} />
          </Link>

          <div className="arrival-season-switch">
            <button
              className={selectedSeason === 'Summer' ? 'active' : ''}
              onClick={() => setSelectedSeason('Summer')}
            >
              Summer
            </button>

            <button
              className={selectedSeason === 'Winter' ? 'active' : ''}
              onClick={() => setSelectedSeason('Winter')}
            >
              Winter
            </button>
          </div>
        </div>

        <div className="arrival-product-grid">
          {currentArrivals.map((product) => (
            <Link
              to={`/shop?product=${product.id}`}
              className="arrival-product"
              key={product.id}
            >
              <div className="arrival-product-image">
                <img src={product.image} alt={product.name} />
                <span className="new-badge">NEW</span>
              </div>

              <div className="arrival-product-info">
                <p>{product.category}</p>
                <h3>{product.name}</h3>
                <span>Rs. {product.price.toLocaleString()}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SEASONAL SALE */}

      <section className="sale-section">

        <div className="sale-content">
          <p className="home-eyebrow">SPECIAL SEASONAL SALE</p>

          <h2>Sale & Offers</h2>

          <p>
            Get the best deals on your favourite fashion.
            Discover beautiful styles at special prices.
          </p>

          <Link to="/shop?sale=true" className="fashion-button">
            SHOP SALE <ArrowRight size={16} />
          </Link>
        </div>

        <div className="sale-visual">
          <div className="sale-tag">
            <span>UP TO</span>
            <strong>50%</strong>
            <span>OFF</span>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}

      <section className="special-offers">
        <div className="offers-heading">
          <p className="home-eyebrow">SPECIAL FOR YOU</p>
          <h2>Special Offers</h2>
          <p>Explore our latest deals and seasonal promotions.</p>
        </div>

        <div className="offers-grid">

          <Link to="/shop?sale=true&season=Summer" className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700"
              alt="Summer women's fashion sale"
            />
            <div className="offer-card-content">
              <span>SUMMER SPECIAL</span>
              <h3>Summer Sale</h3>
              <p>Up to 30% off selected summer styles.</p>
              <strong>SHOP NOW <ArrowRight size={15} /></strong>
            </div>
          </Link>

          <Link to="/shop?sale=true&season=Winter" className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
              alt="Winter women's fashion sale"
            />
            <div className="offer-card-content">
              <span>WINTER SPECIAL</span>
              <h3>Winter Sale</h3>
              <p>Up to 40% off selected winter styles.</p>
              <strong>SHOP NOW <ArrowRight size={15} /></strong>
            </div>
          </Link>

          <Link to="/shop?sale=true" className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"
              alt="Women's special fashion offers"
            />
            <div className="offer-card-content">
              <span>LIMITED TIME</span>
              <h3>Special Deals</h3>
              <p>Discover selected styles at special prices.</p>
              <strong>EXPLORE DEALS <ArrowRight size={15} /></strong>
            </div>
          </Link>

        </div>
      </section>

      {/* BRAND BANNER */}

      <section className="brand-banner">

        <div className="brand-banner-decoration left-decoration">
          ✦
        </div>

        <div className="brand-banner-content">
          <p className="home-eyebrow">
            HIMALAYAN MONAL INTERNATIONAL
          </p>

          <h2>Style That Feels Like You.</h2>

          <p>
            Discover fashion that brings together comfort,
            confidence and timeless elegance.
          </p>

          <Link to="/shop" className="brand-outline-button">
            EXPLORE ALL COLLECTIONS <ArrowRight size={16} />
          </Link>
        </div>

        <div className="brand-banner-decoration right-decoration">
          ✦
        </div>

      </section>

    </main>
  );
}

export default Home;
