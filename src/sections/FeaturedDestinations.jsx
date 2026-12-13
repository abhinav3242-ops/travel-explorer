import { ArrowUpRight } from "lucide-react";
import { featuredDestinations } from "../data/destinations.js";
import DestinationCard from "../components/DestinationCard.jsx";
import "./FeaturedDestinations.css";

export default function FeaturedDestinations() {
  return (
    <section className="section featured" id="featured">
      <div className="container">
        <div className="featured__head">
          <div className="featured__head-main">
            <p className="eyebrow">Featured Destinations</p>
            <h2 className="section-title">Places worth the journey</h2>
          </div>
          <div className="featured__head-aside">
            <p className="section-lead">
              Six destinations our editors keep returning to: for the light, the
              food, the quiet and the stories you bring home.
            </p>
            <a className="text-link" href="#explore">
              View all destinations
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="featured__grid">
          {featuredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
