import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import heroImage from "../assets/images/hero.jpg";
import SmartImage from "../components/SmartImage.jsx";
import "./HeroSection.css";

export default function HeroSection({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(query);
    setQuery("");
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <SmartImage
        src={heroImage}
        alt="The Amalfi Coast, Italy"
        className="hero__image"
        loading="eager"
        fetchPriority="high"
        width={1920}
        height={1276}
        fallbackLabel="Amalfi Coast"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true" />

      <div className="container hero__content">
        <p className="hero__eyebrow">Travel Explorer</p>
        <h1 className="hero__title" id="hero-title">
          The world is waiting <em>to be discovered.</em>
        </h1>
        <p className="hero__lede">
          Thoughtfully curated destinations, honest photography and the kind of
          detail that turns a place on a map into a plan.
        </p>

        <form className="hero__search" role="search" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="hero-search">
            Search destinations
          </label>
          <Search className="hero__search-icon" size={18} aria-hidden="true" />
          <input
            id="hero-search"
            name="destination-search"
            className="hero__search-input"
            type="search"
            placeholder="Search a destination or country…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button className="hero__search-button" type="submit">
            Search
          </button>
        </form>

        <a className="hero__cta" href="#explore">
          Explore Destinations
          <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      <p className="hero__credit">Amalfi Coast, Italy</p>
    </section>
  );
}
