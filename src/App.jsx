import React, { useEffect, useState } from "react";
import TouristPlaces from "./TouristPlaces.jsx";
import { WHATSAPP_NUMBER } from "./data.js";

const heroSlides = [
  { image: "/images/viewpoint (2).webp", eyebrow: "YOUR JAISALMER STORY STARTS HERE", titleStart: "Find your way", titleEmphasis: "to the Golden City.", description: "Thoughtful rides, local know-how, and a little more room to fall in love with Rajasthan.", note: "FROM FORT GATES TO DESERT SUNSETS" },
  { image: "/images/desart.webp", eyebrow: "WIDE DESERT ROADS, QUIET MOMENTS", titleStart: "Travel beyond", titleEmphasis: "the golden dunes.", description: "Plan a comfortable desert journey with a trusted local taxi and an experienced Jaisalmer driver.", note: "DESERT ADVENTURES START HERE" },
  { image: "/images/camp.webp", eyebrow: "COMFORT UNDER THE OPEN SKY", titleStart: "Stay close", titleEmphasis: "to the desert.", description: "Enjoy easy pickup and return transfers for desert camps, cultural evenings and starlit stays.", note: "CAMPS, CULTURE AND NIGHT SKIES" },
  { image: "/images/kuldhara1.jpeg", eyebrow: "HISTORY BEYOND THE CITY", titleStart: "Explore old", titleEmphasis: "stories in stone.", description: "Visit Kuldhara and Jaisalmer’s historic landmarks with flexible sightseeing and local guidance.", note: "ANCIENT LANES AND TIMELESS STORIES" },
  { image: "/images/night.webp", eyebrow: "EVENINGS TO REMEMBER", titleStart: "Experience", titleEmphasis: "Jaisalmer after dark.", description: "Move comfortably between folk shows, dinner plans, hotels and peaceful desert viewpoints.", note: "FOLK MUSIC, DINNER AND NIGHT TRAVEL" },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const heroSlide = heroSlides[heroIndex];

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Pallavi Tour and Travels home">
          <span className="brand-mark">PT</span>
          <span><strong>PALLAVI TOUR AND TRAVELS</strong><small>JAISALMER • PRIVATE RIDES</small></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>☰</button>
        <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#cars" onClick={() => setMobileMenuOpen(false)}>Taxi service</a>
          <a href="#tourist-places" onClick={() => setMobileMenuOpen(false)}>Tourist places</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>Our story</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href="#cars">Find your ride <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" style={{ backgroundImage: `url("${heroSlide.image}")` }} />
          <div className="hero-shade" />
          <div className="hero-content" key={heroIndex}>
            <div className="eyebrow light"><span /> {heroSlide.eyebrow}</div>
            <h1>{heroSlide.titleStart}<br /><em>{heroSlide.titleEmphasis}</em></h1>
            <p>{heroSlide.description}</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#cars">Explore taxi service <span>↗</span></a>
              <a className="text-link light-link" href="#tourist-places">Discover Jaisalmer <span>↓</span></a>
            </div>
          </div>
          <div className="hero-note"><span className="note-line" /> {heroSlide.note}</div>
          <div className="hero-count"><b>{String(heroIndex + 1).padStart(2, "0")}</b><span> / {String(heroSlides.length).padStart(2, "0")}</span><i /></div>
          <div className="hero-dots" aria-label="Choose hero slide">
            {heroSlides.map((slide, index) => <button key={slide.image} className={index === heroIndex ? "active" : ""} onClick={() => setHeroIndex(index)} aria-label={`Show slide ${index + 1}`} />)}
          </div>
        </section>

        <section className="trust-strip" aria-label="Service highlights">
          <div><span className="trust-icon">✳</span><p><strong>Local, by nature</strong><small>People who know these roads</small></p></div>
          <div className="trust-booking"><span className="trust-icon">☎</span><p><strong>Taxi booking</strong><a href="tel:+918696830248">+91 86968 30248</a></p></div>
          <div><span className="trust-icon">↗</span><p><strong>Easy to get going</strong><small>Talk directly to our team</small></p></div>
        </section>

        <section className="section taxi-section" id="cars">
          <div className="taxi-heading">
            <div>
              <div className="eyebrow"><span /> LOCAL TAXI SERVICE</div>
              <h2>Travel Jaisalmer<br /><em>comfortably and safely.</em></h2>
            </div>
            <p className="section-intro">Clean cars, experienced local drivers and reliable service for airport transfers, city sightseeing, hotel pickups and long-distance Rajasthan trips.</p>
          </div>
          <div className="taxi-layout">
            <div className="taxi-image">
              <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Toyota_Innova_Crysta_2.4_Z_side.jpg?width=1200" alt="Indian Toyota Innova Crysta tourist taxi near Jaisalmer Fort" />
              <span>CAR &amp; TOURIST TAXI SERVICE</span>
            </div>
            <div className="taxi-copy">
              <p className="taxi-lead">A dependable taxi for every plan, from a short ride across the city to a full day of desert travel.</p>
              <div className="taxi-services">
                <div><b>01</b><span><strong>Safe, comfortable rides</strong><small>Well-maintained vehicles and careful, route-aware driving.</small></span></div>
                <div><b>02</b><span><strong>Good local drivers</strong><small>Polite, responsible drivers who know Jaisalmer and nearby destinations.</small></span></div>
                <div><b>03</b><span><strong>Flexible travel</strong><small>Airport and railway pickup, city tours, sightseeing and outstation trips.</small></span></div>
              </div>
              <div className="taxi-contact">
                <small>Call for taxi booking</small>
                <a href="tel:+918696830248">+91 86968 30248</a>
                <div>
                  <a className="button button-dark" href="tel:+918696830248">Call now <span>↗</span></a>
                  <a className="button button-gold" href="https://wa.me/918696830248?text=Hello%2C%20I%20need%20a%20taxi%20service%20in%20Jaisalmer." target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TouristPlaces />

        <section className="experience-section" id="about">
          <div className="experience-image">
            <img src="/images/desart.webp" alt="Desert landscape in Jaisalmer" loading="lazy" />
            <img src="/images/desart1.webp" alt="Golden desert dunes in Jaisalmer" loading="lazy" />
            <span>JAISALMER, AT YOUR OWN PACE</span>
          </div>
          <div className="experience-copy">
            <div className="eyebrow"><span /> MORE THAN A RIDE</div>
            <h2>Good journeys<br />start with <em>good people.</em></h2>
            <p>We’re here to make getting around Jaisalmer feel easy. From the first hello to the last stop, our local team helps you find a ride that fits your plans.</p>
            <div className="experience-points"><div><b>01</b><span><strong>Tell us your plan</strong><small>Share where you’re going and when.</small></span></div><div><b>02</b><span><strong>Choose your ride</strong><small>Pick a car that feels right for your group.</small></span></div><div><b>03</b><span><strong>Enjoy the journey</strong><small>Our team follows up to confirm the details.</small></span></div></div>
          </div>
        </section>

        <section className="quote-section">
          <span className="quote-mark">“</span>
          <blockquote>Some places stay with you long after the road ends.</blockquote>
          <p>LET JAISALMER BE ONE OF THEM</p>
        </section>

        <section className="contact-section" id="contact">
          <div><div className="eyebrow light"><span /> READY WHEN YOU ARE</div><h2>Where will Jaisalmer<br /><em>take you?</em></h2><p>Tell us what you have in mind. We’ll help you find a ride for the journey.</p></div>
          <a className="button button-gold" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Pallavi Tour and Travels, I need a taxi service in Jaisalmer.")}`} target="_blank" rel="noreferrer">Chat with our taxi team <span>↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <a className="brand footer-brand" href="#home"><span className="brand-mark">PT</span><span><strong>PALLAVI TOUR AND TRAVELS</strong><small>JAISALMER • PRIVATE RIDES</small></span></a>
          <div className="footer-contact">
            <div><span aria-hidden="true">📍</span><p><small>Office address</small><strong>Amar Sahid Shagrmal Gopa Colony, Jaisalmer</strong></p></div>
            <a href="tel:+918696830248"><span aria-hidden="true">☎</span><p><small>Call taxi service</small><strong>+91 86968 30248</strong></p></a>
          </div>
        </div>
        <p>Made for the roads less hurried.<br />Jaisalmer, Rajasthan, India</p>
        <div className="footer-right"><a href="#cars">Taxi service</a><a href="#tourist-places">Tourist places</a><a href="#contact">Get in touch</a><small>© {new Date().getFullYear()} Pallavi Tour and Travels.</small></div>
      </footer>
      <div className="floating-actions">
        <a className="floating-call" href="tel:+918696830248" aria-label="Call taxi service">☎</a>
        <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I need a taxi service in Jaisalmer.")}`} target="_blank" rel="noreferrer" aria-label="Contact taxi service on WhatsApp">✆ <span>Taxi on WhatsApp</span></a>
      </div>

    </>
  );
}

export default App;
