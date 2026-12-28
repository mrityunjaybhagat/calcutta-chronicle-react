import { MagazineCard } from "./Cards";
import ViewToggle from "./ViewToggle";
import "./MagazineBrowser.css";

export function getMagazineYears(issues) {
  return [...new Set(
    issues
      .map((issue) => Number(issue.year))
      .filter((year) => Number.isInteger(year) && year > 0)
  )].sort((a, b) => b - a);
}

export function filterMagazinesByYear(issues, year) {
  return year
    ? issues.filter((issue) => String(issue.year) === String(year))
    : issues;
}

export function MagazineControls({
  issues,
  year,
  onYearChange,
  view,
  onViewChange,
}) {
  const years = getMagazineYears(issues);

  return (
    <div className="magazine-controls">
      <label className="magazine-year-control">
        <span>Year</span>
        <select
          value={year}
          onChange={(event) => onYearChange(event.target.value)}
          aria-label="Filter magazines by year"
        >
          <option value="">All years</option>
          {years.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>

      <ViewToggle
        view={view}
        onChange={onViewChange}
        label="Magazine view"
      />
    </div>
  );
}

export function MagazineResults({ issues, view, archive = false }) {
  return (
    <div
      className={
        view === "list"
          ? "magazine-list"
          : "magazine-grid" + (archive ? " magazine-archive" : "")
      }
    >
      {issues.map((issue) => (
        <MagazineCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
}
