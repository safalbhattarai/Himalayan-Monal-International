
import { Link } from 'react-router-dom';
import './Home.css';

const summerCategories = [
  {
    name: 'T-Shirts',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700',
  },
  {
    name: 'Tops & Blouses',
    image:
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700',
  },
  {
    name: 'Pants & Trousers',
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=700',
  },
  {
    name: 'Summer Dresses',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700',
  },
  {
    name: 'Skirts',
    image:
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700',
  },
  {
    name: 'Summer Co-ord Sets',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700',
  },
];

const winterCategories = [
  {
    name: 'Cardigans',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700',
  },
  {
    name: 'Winter T-Shirts',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700',
  },
  {
    name: 'Pants & Trousers',
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d7b2f7b2a8?w=700',
  },
  {
    name: 'Winter Co-ord Sets',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700',
  },
  {
    name: 'Jackets',
    image:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700',
  },
  {
    name: 'Long Coats',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700',
  },
  {
    name: 'Short Coats',
    image:
      'https://images.unsplash.com/photo-1548624313-0396c75e4e7e?w=700',
  },
  {
    name: 'Winter Skirts',
    image:
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700',
  },
  {
    name: 'Hoodies',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700',
  },
];

const offers = [
  {
    title: 'Seasonal Sale',
    description: 'Discover selected styles at special prices.',
    button: 'SHOP SALE',
  },
  {
    title: 'New Arrivals',
    description: 'Explore the latest women’s fashion collection.',
    button: 'EXPLORE NEW',
  },
  {
    title: 'Special Offers',
    description: 'Find your favourite looks for less.',
    button: 'VIEW OFFERS',
  },
];

function CategorySection({ title, subtitle, categories, season }) {
  return (
    <section className={`season-section ${season}`}>
      <div className="season-heading">
        <div>
          <p className="home-eyebrow">HIMALAYAN MONAL COLLECTION</p>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <Link to="/shop" className="season-shop-link">
          SHOP ALL →
        </Link>
      </div>

      <div className="season-category-grid">
        {categories.map((category) => (
          <Link
            to="/shop"
            className="season-category-card"
            key={category.name}
          >
            <img src={category.image} alt={category.name} />

            <div className="season-category-overlay">
              <h3>{category.name}</h3>
              <span>Explore Collection →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Home() {
  return (
    <main className="fashion-home">

      {/* HERO SECTION */}

      <section className="fashion-hero">
        <div className="fashion-hero-content">
          <p className="home-eyebrow">HIMALAYAN MONAL INTERNATIONAL</p>

          <h1>
            YOUR STYLE.
            <br />
            YOUR SEASON.
          </h1>

          <p>
            Discover elegant, modern and timeless women’s fashion.
            Find your favourite looks for every season and every occasion.
          </p>

          <Link to="/shop" className="fashion-button">
            SHOP COLLECTION
          </Link>
        </div>
      </section>

      {/* SHOP BY SEASON */}

      <section className="season-intro">
        <p className="home-eyebrow">FASHION FOR EVERY SEASON</p>
        <h2>Discover Your Style</h2>
        <p>
          Explore carefully selected styles for warm days, chilly evenings
          and everything in between.
        </p>
      </section>

      {/* SUMMER COLLECTION */}

      <CategorySection
        title="Summer Collection"
        subtitle="Light, fresh and effortless styles for warmer days."
        categories={summerCategories}
        season="summer-season"
      />

      {/* WINTER COLLECTION */}

      <CategorySection
        title="Winter Collection"
        subtitle="Layer up in elegant, comfortable and timeless winter styles."
        categories={winterCategories}
        season="winter-season"
      />

      {/* NEW ARRIVALS */}

      <section className="new-arrivals-banner">
        <div>
          <p className="home-eyebrow">JUST ARRIVED</p>
          <h2>Meet Your New Favourite Looks</h2>
          <p>
            Refresh your wardrobe with the latest styles from
            Himalayan Monal International.
          </p>
          <Link to="/shop" className="fashion-button">
            SHOP NEW ARRIVALS
          </Link>
        </div>
      </section>

      {/* SALE AND OFFERS */}

      <section className="offers-section">
        <div className="season-heading">
          <div>
            <p className="home-eyebrow">SPECIAL FOR YOU</p>
            <h2>Sale & Special Offers</h2>
            <p>Discover exciting collections and seasonal promotions.</p>
          </div>
        </div>

        <div className="offers-grid">
          {offers.map((offer, index) => (
            <div className={`offer-card offer-${index + 1}`} key={offer.title}>
              <p className="home-eyebrow">HIMALAYAN MONAL</p>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>

              <Link to="/shop" className="offer-link">
                {offer.button} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* BRAND BANNER */}

      <section className="brand-banner">
        <p className="home-eyebrow">HIMALAYAN MONAL INTERNATIONAL</p>
        <h2>Style That Feels Like You.</h2>
        <p>
          Discover fashion that brings together comfort, confidence
          and timeless elegance.
        </p>

        <Link to="/shop" className="fashion-button">
          EXPLORE ALL COLLECTIONS
        </Link>
      </section>

    </main>
  );
}

export default Home;
