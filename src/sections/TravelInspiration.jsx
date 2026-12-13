import { ArrowRight } from "lucide-react";
import inspirationImage from "../assets/images/inspiration.jpg";
import SmartImage from "../components/SmartImage.jsx";
import "./TravelInspiration.css";

export default function TravelInspiration() {
  return (
    <section className="section inspiration" id="inspiration">
      <div className="container inspiration__grid">
        <figure className="inspiration__media">
          <div className="inspiration__plate">
            <SmartImage
              src={inspirationImage}
              alt="Travel photography"
              className="inspiration__image"
              width={1600}
              height={1065}
              fallbackLabel="Travel Inspiration"
            />
          </div>
          <figcaption className="inspiration__caption">
            <span>Field notes</span>
            <span className="inspiration__caption-num">No. 01</span>
          </figcaption>
        </figure>

        <div className="inspiration__content">
          <p className="eyebrow">Travel Inspiration</p>
          <h2 className="inspiration__title">
            Collect places, <em>not things.</em>
          </h2>
          <p className="inspiration__text">
            The best souvenirs are stories: a wrong turn that became a
            viewpoint, a bakery you found twice, the hour you sat with a map and
            decided to go anyway.
          </p>
          <blockquote className="inspiration__quote">
            “Travel is the only thing you buy that makes you richer.”
          </blockquote>
          <a className="text-link inspiration__link" href="#featured">
            Start exploring
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
