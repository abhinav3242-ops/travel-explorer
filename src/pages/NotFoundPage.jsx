import { ArrowUpRight, Compass } from "lucide-react";
import { homeHref } from "../lib/router.js";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <section className="section not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <span className="not-found__icon" aria-hidden="true">
          <Compass size={26} strokeWidth={1.4} />
        </span>
        <p className="eyebrow">Off the map</p>
        <h1 className="section-title" id="not-found-title">
          This page wandered off
        </h1>
        <p className="section-lead not-found__lead">
          The link may be old or mistyped. The collection is still where you
          left it.
        </p>
        <a className="text-link" href={homeHref}>
          Back to Travel Explorer
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
