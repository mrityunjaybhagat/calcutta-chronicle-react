import { useSearchParams, Link } from "react-router-dom";
import PageTitle from "./PageTitle";
import ArchiveSearch from "./ArchiveSearch";
import Pagination, { usePagination } from "./Pagination";
import { StoryCard } from "./Cards";
import ViewToggle, { ARTICLE_VIEW_KEY, useViewPreference } from "./ViewToggle";
import "./StoryArchive.css";

export default function StoryArchive({
  title,
  description,
  crumb,
  stories = [],
  categories = [],
  clearPath,
  searchPlaceholder = "Search stories...",
  showExcerpt = false,
}) {
  const [params] = useSearchParams();
  const [view, changeView] = useViewPreference(ARTICLE_VIEW_KEY);

  const withCategory = categories.length > 0;
  const query = (params.get("q") || "").trim().toLowerCase();
  const category = withCategory ? params.get("category") || "" : "";

  const filtered = stories.filter((story) => {
    const matchesCategory = !category || story.categorySlug === category;
    const matchesSearch =
      !query ||
      [story.title, story.category, story.excerpt].some((value) =>
        (value || "").toLowerCase().includes(query)
      );

    return matchesCategory && matchesSearch;
  });

  const pagination = usePagination(filtered, 9);

  return (
    <section className="container section archive-page story-archive">
      <PageTitle title={title} description={description} crumb={crumb} />

      <div className="archive-toolbar">
        <span aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "Article" : "Articles"}
        </span>

        <div className="story-archive-controls">
          <ArchiveSearch
            placeholder={searchPlaceholder}
            categories={categories}
            withCategory={withCategory}
          />

          <ViewToggle view={view} onChange={changeView} label="Article view" />
        </div>
      </div>

      {pagination.shown.length > 0 ? (
        <div
          className={
            view === "grid"
              ? "story-grid archive-grid story-archive-grid"
              : "story-archive-list"
          }
        >
          {pagination.shown.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              excerpt={showExcerpt || view === "list"}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No posts found</h2>
          <p>{withCategory ? "Try changing your search or category." : "Try a different search term."}</p>
          <Link to={clearPath} className="button outline">
            {withCategory ? "CLEAR FILTERS" : "CLEAR SEARCH"}
          </Link>
        </div>
      )}

      <Pagination {...pagination} total={filtered.length} />
    </section>
  );
}
