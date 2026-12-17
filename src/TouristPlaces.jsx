import React from "react";
import { destinations } from "./data.js";
import "./TouristPlaces.css";

function TouristPlaces() {
  const [featuredPlace, ...places] = destinations;

  return (
    <section className="tourist-places" id="tourist-places">
      <header className="tourist-places-heading">
        <div>
          <div className="eyebrow light"><span /> PLACES TO SEE, STORIES TO EXPERIENCE</div>
          <h2>Find your kind<br />of <em>Jaisalmer.</em></h2>
        </div>
        <div className="tourist-places-intro">
          <p>From golden sandstone and quiet lake mornings to camel rides, wildlife and folk culture, find the experiences that make a Jaisalmer visit unforgettable.</p>
          <a className="text-link light-link" href="#contact">Plan your visit <span>↗</span></a>
        </div>
      </header>

      <div className="tourist-places-grid">
        <article className="tourist-place-card tourist-place-featured">
          <img src={featuredPlace.image} alt={featuredPlace.name} fetchPriority="high" />
          <div className="tourist-place-shade" />
          <div className="tourist-place-copy">
            <span className="tourist-place-tag">{featuredPlace.tag}</span>
            <h3>{featuredPlace.name}</h3>
            <p>{featuredPlace.detail}</p>
            <a href="#contact" aria-label={`Plan a visit to ${featuredPlace.name}`}>Plan a visit <span>↗</span></a>
          </div>
        </article>
        {places.map((place, index) => (
          <article className="tourist-place-card" key={place.name}>
            <img src={place.image} alt={place.name} loading="lazy" />
            <div className="tourist-place-shade" />
            <span className="tourist-place-number">{String(index + 2).padStart(2, "0")}</span>
            <div className="tourist-place-copy">
              <span className="tourist-place-tag">{place.tag}</span>
              <h3>{place.name}</h3>
              <p>{place.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TouristPlaces;
