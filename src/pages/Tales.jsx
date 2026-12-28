import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getData } from "../api/wordpress";
import SectionHeading from "../components/SectionHeading";
import ArchiveSearch from "../components/ArchiveSearch";
import { CategoryCard } from "../components/Cards";

export default function Tales() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [params, setParams] = useSearchParams();

  const query = (params.get("q") || "").trim().toLowerCase();
  const sort = params.get("sort") || "az";

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getData("categories", {
          per_page: 100,
          orderby: "name",
          order: "asc",
        });

        const formatted = data
          .filter((item) => item.slug !== "uncategorized")
          .map((item) => ({
            id: item.id,
            name: new DOMParser()
              .parseFromString(item.name, "text/html")
              .body.textContent,
            slug: item.slug,
            count: item.count,
            image: item.image_url || "/images/hero.webp",
          }));

        setCategories(formatted);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Search and sort categories.
  const filtered = categories
    .filter((category) =>
      category.name.toLowerCase().includes(query)
    )
    .sort((a, b) => {
      switch (sort) {
        case "za":
          return b.name.localeCompare(a.name);

        case "most":
          return b.count - a.count;

        case "least":
          return a.count - b.count;

        default:
          return a.name.localeCompare(b.name);
      }
    });

  const changeSort = (value) => {
    const next = new URLSearchParams(params);

    if (value === "az") {
      next.delete("sort");
    } else {
      next.set("sort", value);
    }

    setParams(next, { replace: true });
  };

  return (
    <section className="section container tales-page">

      <SectionHeading
        eyebrow="Tales of Calcutta"
        title="Popular Stories"
      />

      {!loading && !error && (
        <div className="archive-toolbar">

          <span aria-live="polite">
            {filtered.length}{" "}
            {filtered.length === 1
              ? "category"
              : "categories"}
          </span>

          <div className="archive-search">

            <ArchiveSearch
              placeholder="Search categories..."
            />

            <select
              value={sort}
              onChange={(e) => changeSort(e.target.value)}
              aria-label="Sort categories"
            >
              <option value="az">Name: A–Z</option>
              <option value="za">Name: Z–A</option>
              <option value="most">Most articles</option>
              <option value="least">Fewest articles</option>
            </select>

          </div>

        </div>
      )}

      {loading ? (
        <div className="empty-state">
          <p>Loading categories...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <h2>Unable to load categories</h2>
          <p>{error}</p>
        </div>
      ) : filtered.length ? (
        <div className="category-grid">
          {filtered.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              showCount
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No categories found</h2>
          <p>Try a different search term.</p>

          <Link to="/tales" className="button outline">
            CLEAR FILTERS
          </Link>
        </div>
      )}

    </section>
  );
}