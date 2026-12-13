import { categories } from "../data/categories.js";
import CategoryCard from "../components/CategoryCard.jsx";
import "./ExploreCategories.css";

export default function ExploreCategories({ activeCategory, onSelectCategory }) {
  return (
    <section className="section categories" id="categories">
      <div className="container">
        <div className="categories__head">
          <div>
            <p className="eyebrow">Explore by Category</p>
            <h2 className="section-title">However you like to travel</h2>
          </div>
          <p className="section-lead categories__lead">
            Filter by mood, not just by map: pick a card to narrow the
            collection below.
          </p>
        </div>

        <div className="categories__grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              active={activeCategory === category.id}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
