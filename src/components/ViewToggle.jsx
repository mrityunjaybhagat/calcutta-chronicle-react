import { useState } from "react";
import "./ViewToggle.css";

export const ARTICLE_VIEW_KEY = "calcutta-chronicle-posts-view";
export const MAGAZINE_VIEW_KEY = "calcutta-chronicle-magazines-view";

export function useViewPreference(storageKey) {
  const [view, setView] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  });

  const changeView = (nextView) => {
    setView(nextView);

    try {
      localStorage.setItem(storageKey, nextView);
    } catch {
      // Continue using the selected view if storage is unavailable.
    }
  };

  return [view, changeView];
}

export default function ViewToggle({ view, onChange, label = "View" }) {
  return (
    <div className="post-view-toggle" role="group" aria-label={label}>
      <button
        type="button"
        className={view === "grid" ? "active" : ""}
        aria-pressed={view === "grid"}
        onClick={() => onChange("grid")}
        title="Grid view"
      >
        <span className="post-grid-icon" aria-hidden="true">
          <span /><span /><span /><span />
        </span>
        <span>Grid</span>
      </button>

      <button
        type="button"
        className={view === "list" ? "active" : ""}
        aria-pressed={view === "list"}
        onClick={() => onChange("list")}
        title="List view"
      >
        <span className="post-list-icon" aria-hidden="true">
          <span /><span /><span />
        </span>
        <span>List</span>
      </button>
    </div>
  );
}
