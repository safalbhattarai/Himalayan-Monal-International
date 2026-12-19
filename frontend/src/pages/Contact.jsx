
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const phone = '9841045897';
const whatsapp = '977984104597';
const email = 'himalayanmonal@gmail.com';

const branches = [
  {
    name: 'Imadol Branch',
    address: 'Imadol, Lalitpur, Nepal',
    detail: 'Near Siddhartha Bank',
    mapUrl:
      'https://www.google.com/maps/place/Siddhartha+Bank+%7C+Imadol/@27.6614375,85.3406126,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb19e2792e13a1:0x65d2f5489c8468fa!8m2!3d27.6614375!4d85.3431875!16s%2Fg%2F11s84ztcjx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    mapEmbed:
      'https://maps.google.com/maps?q=27.6614375,85.3431875&z=16&output=embed',
  },
  {
    name: 'Radhe Radhe Branch',
    address: 'Radhe Radhe, Bhaktapur, Nepal',
    detail: 'Visit our Radhe Radhe fashion store',
    mapUrl:
      'https://www.google.com/maps/place/Himalayan+Monal/@27.6759321,85.3929448,17z/data=!3m1!4b1!4m6!3m5!3m5!1s0x39eb1b6fbbdd8d81:0x8dcd2e5c4de026c0!8m2!3d27.6759322!4d85.3978157!16s%2Fg%2F11l1p18kwz?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    mapEmbed:
      'https://maps.google.com/maps?q=27.6759322,85.3978157&z=16&output=embed',
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError('Please complete your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(
      formData.subject ||
        'Website Inquiry - Himalayan Monal International'
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Phone: ${formData.phone}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="hmi-contact">
      {/* HERO */}
      <section className="contact-hero">
        <img
          className="contact-hero-img"
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=2000&q=85"
          alt="Fashion boutique collection"
        />

        <div className="contact-hero-shade"></div>

        <div className="contact-hero-content">
          <span className="contact-label">
            HIMALAYAN MONAL INTERNATIONAL
          </span>

          <h1>
            We'd love to
            <br />
            hear from you.
          </h1>

          <p>
            Questions about our collections, your orders, or our stores?
            Our team is here to help make your shopping experience special.
          </p>

          <a href="#contact-details" className="contact-hero-btn">
            Get in Touch <span>↓</span>
          </a>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section
        className="contact-details section-space"
        id="contact-details"
      >
        <div className="contact-heading">
          <span className="contact-label">LET'S CONNECT</span>
          <h2>We are here for you.</h2>
          <p>
            Reach out to us for fashion inquiries, shopping assistance,
            or information about our stores.
          </p>
        </div>

        <div className="contact-info-grid">
          <a href={`tel:${phone}`} className="contact-info-card">
            <span className="contact-card-number">01</span>
            <span className="contact-card-label">CALL US</span>
            <h3>{phone}</h3>
            <p>Talk to our team</p>
          </a>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-card"
          >
            <span className="contact-card-number">02</span>
            <span className="contact-card-label">WHATSAPP</span>
            <h3>Chat with us</h3>
            <p>Quick questions and shopping inquiries</p>
          </a>

          <a href={`mailto:${email}`} className="contact-info-card">
            <span className="contact-card-number">03</span>
            <span className="contact-card-label">EMAIL US</span>
            <h3>{email}</h3>
            <p>Send us your questions</p>
          </a>
        </div>
      </section>

      {/* MESSAGE FORM */}
      <section className="contact-form-section">
        <div className="contact-form-visual">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"
            alt="Elegant women's fashion"
          />

          <div className="contact-form-visual-shade">
            <span className="contact-label">YOUR STYLE MATTERS</span>
            <h2>Every question deserves a beautiful answer.</h2>
            <p>
              We would love to help you find the perfect fashion experience.
            </p>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <span className="contact-label">SEND US A MESSAGE</span>
          <h2>How can we help?</h2>

          <p className="contact-form-intro">
            Fill out the form below. Your default email application
            will open with your message prepared.
          </p>

          <form className="hmi-contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="hmi-name">Your Name *</label>
                <input
                  id="hmi-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="hmi-phone">Phone Number</label>
                <input
                  id="hmi-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="hmi-email">Email Address *</label>
              <input
                id="hmi-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="hmi-subject">Subject</label>
              <input
                id="hmi-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your inquiry about?"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="hmi-message">Your Message *</label>
              <textarea
                id="hmi-message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            {error && <p className="contact-form-error">{error}</p>}

            <button type="submit" className="contact-submit-btn">
              Prepare Email <span>→</span>
            </button>

            <p className="contact-form-note">
              This form prepares an email for you to send. It does not
              automatically send or store messages on the website.
            </p>
          </form>
        </div>
      </section>

      {/* SHOP LOCATIONS */}
      <section className="contact-branches section-space">
        <div className="contact-heading">
          <span className="contact-label">VISIT OUR STORES</span>
          <h2>Two stores. One fashion destination.</h2>
          <p>
            Visit our stores in Lalitpur and Bhaktapur.
            We look forward to welcoming you.
          </p>
        </div>

        <div className="contact-branch-grid">
          {branches.map((branch) => (
            <article className="contact-branch-card" key={branch.name}>
              <div className="contact-branch-info">
                <span className="contact-branch-tag">HMI STORE</span>
                <h3>{branch.name}</h3>
                <p className="contact-branch-address">{branch.address}</p>
                <p>{branch.detail}</p>

                <div className="contact-opening-hours">
                  <span>OPENING HOURS</span>
                  <strong>Every day · 9 AM – 8 PM</strong>
                </div>

                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-directions-btn"
                >
                  Get Directions <span>↗</span>
                </a>
              </div>

              <div className="contact-map">
                <iframe
                  title={`${branch.name} Google Maps`}
                  src={branch.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="contact-social">
        <div className="contact-social-inner">
          <span className="contact-label">FOLLOW OUR STYLE</span>
          <h2>Stay inspired. Stay connected.</h2>
          <p>
            Follow us for new collections, fashion inspiration,
            and the latest updates from Himalayan Monal International.
          </p>

          <div className="contact-social-links">
            <a
              href="https://www.facebook.com/ehimalayanmonal"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook <span>↗</span>
            </a>

            <a
              href="https://www.instagram.com/himalayanmonal.hmi/?hl=en-in"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="contact-final">
        <h2>Discover a style that feels like you.</h2>
        <p>
          Explore elegant, modern, and affordable women's fashion.
        </p>

        <Link to="/shop" className="contact-final-btn">
          Explore Collection <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Contact;
