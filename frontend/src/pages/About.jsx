
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const values = [
  {
    number: '01',
    title: 'Premium Style',
    text: 'Elegant, modern and carefully selected fashion for women who love expressing themselves through style.',
  },
  {
    number: '02',
    title: 'Direct Import',
    text: 'We bring fashion collections directly from China, giving customers access to fresh and exciting styles.',
  },
  {
    number: '03',
    title: 'Affordable Elegance',
    text: 'We believe beautiful fashion should be accessible, combining modern looks with prices our customers can enjoy.',
  },
  {
    number: '04',
    title: 'Fashion for Every Occasion',
    text: 'From everyday essentials to special moments, discover clothing for every season and every mood.',
  },
];

const branches = [
  {
    name: 'Imadol Branch',
    location: 'Imadol, Lalitpur, Nepal',
    detail: 'Near Siddhartha Bank',
    map: 'https://www.google.com/maps/place/Siddhartha+Bank+%7C+Imadol/@27.6614375,85.3406126,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb19e2792e13a1:0x65d2f5489c8468fa!8m2!3d27.6614375!4d85.3431875!16s%2Fg%2F11s84ztcjx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    name: 'Radhe Radhe Branch',
    location: 'Radhe Radhe, Bhaktapur, Nepal',
    detail: 'Visit our Radhe Radhe fashion store',
    map: 'https://www.google.com/maps/place/Himalayan+Monal/@27.6759321,85.3929448,17z/data=!3m1!4b1!4m6!3m5!3m5!1s0x39eb1b6fbbdd8d81:0x8dcd2e5c4de026c0!8m2!3d27.6759322!4d85.3978157!16s%2Fg%2F11l1p18kwz?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },
];

function About() {
  return (
    <main className="hmi-about">
      <section className="about-hero">
        <img
          className="about-hero-img"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=85"
          alt="Elegant women's fashion"
        />

        <div className="about-hero-shade"></div>

        <div className="about-hero-content">
          <span className="about-label">HIMALAYAN MONAL INTERNATIONAL</span>

          <h1>
            Fashion that inspires.
            <br />
            Elegance that stays.
          </h1>

          <p>
            Discover modern women's fashion designed for every season,
            every occasion, and every beautiful moment.
          </p>

          <Link to="/shop" className="about-btn">
            Explore Our Collection <span>→</span>
          </Link>
        </div>

        <div className="about-hero-footer">
          <span>ESTABLISHED 2081</span>
          <span className="about-footer-line"></span>
          <span>PREMIUM · MODERN · AFFORDABLE</span>
        </div>
      </section>

      <section className="about-story section-space">
        <div className="about-story-photo">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"
            alt="Fashion collection and elegant outfits"
          />
          <div className="about-photo-note">
            <span>Style for every season</span>
          </div>
        </div>

        <div className="about-story-text">
          <span className="about-label">OUR STORY</span>

          <h2>
            More than fashion.
            <br />
            A feeling of confidence.
          </h2>

          <p>
            Himalayan Monal International is a women's fashion business
            offering stylish clothing for every season and occasion.
            We believe fashion is more than what you wear — it is a way
            to express yourself, celebrate your individuality, and feel
            confident in every moment.
          </p>

          <p>
            As a direct importer from China, we bring modern fashion
            collections and exciting styles to our customers in Nepal.
            Our focus is on creating a shopping experience that brings
            together elegance, affordability, and contemporary fashion.
          </p>

          <p>
            With our stores in Imadol, Lalitpur and Radhe Radhe,
            Bhaktapur, along with our online shopping experience, we
            make discovering your favorite styles easier and more enjoyable.
          </p>

          <Link to="/shop" className="about-underlined-link">
            Discover Our Collections <span>→</span>
          </Link>
        </div>
      </section>

      <section className="about-mission">
        <div className="about-mission-inner">
          <span className="about-label">OUR MISSION</span>

          <h2>
            To help women feel beautiful,
            <br />
            comfortable and confident
            <br />
            through fashion.
          </h2>

          <p>
            We celebrate the individuality of every woman through fashion
            that brings together style, comfort, and confidence.
          </p>
        </div>
      </section>

      <section className="about-values section-space">
        <div className="about-heading">
          <span className="about-label">THE HMI EXPERIENCE</span>
          <h2>What makes us special?</h2>
          <p>
            Our approach to fashion is built around elegance, value,
            and a love for modern style.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value-card" key={value.number}>
              <span className="about-value-number">{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-fashion-banner">
        <img
          src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=2000&q=85"
          alt="Modern women's fashion style"
        />

        <div className="about-fashion-shade"></div>

        <div className="about-fashion-content">
          <span className="about-label">YOUR STYLE. YOUR STORY.</span>
          <h2>Find something that feels like you.</h2>
          <p>
            Explore modern fashion, timeless elegance, and styles
            that make every moment feel special.
          </p>

          <Link to="/shop" className="about-btn">
            Shop Our Collection <span>→</span>
          </Link>
        </div>
      </section>

      <section className="about-locations section-space">
        <div className="about-heading">
          <span className="about-label">VISIT OUR STORES</span>
          <h2>Find your fashion destination.</h2>
          <p>
            Visit us in Lalitpur or Bhaktapur, or shop online
            from anywhere in Nepal.
          </p>
        </div>

        <div className="about-branch-grid">
          {branches.map((branch) => (
            <article className="about-branch-card" key={branch.name}>
              <div className="about-branch-top">
                <span className="about-monogram">HMI</span>
                <span className="about-branch-tag">OUR STORE</span>
              </div>

              <h3>{branch.name}</h3>
              <p className="about-branch-location">{branch.location}</p>
              <p>{branch.detail}</p>

              <div className="about-branch-hours">
                <span>OPEN DAILY</span>
                <strong>9 AM – 8 PM</strong>
              </div>

              <a
                href={branch.map}
                target="_blank"
                rel="noopener noreferrer"
                className="about-underlined-link"
              >
                Get Directions <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="about-delivery">
        <div className="about-delivery-inner">
          <span className="about-label">SHOP FROM ANYWHERE</span>
          <h2>Fashion delivered across Nepal.</h2>
          <p>
            Can't visit our stores? Explore your favorite looks online
            and enjoy Nepal-wide delivery from Himalayan Monal International.
          </p>

          <Link to="/shop" className="about-btn about-btn-dark">
            Shop Online <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;
