import { useState, useEffect } from "react";
import { Link, useSearchParams, useParams } from "react-router-dom";

import { getData } from "../api/wordpress";
import { issues as legacyIssues } from "../data/content";

import PageTitle from "../components/PageTitle";
import Pagination, { usePagination } from "../components/Pagination";
import ArchiveSearch from "../components/ArchiveSearch";
import { Cover } from "../components/Cards";

import {
  MAGAZINE_VIEW_KEY,
  useViewPreference,
} from "../components/ViewToggle";

import {
  MagazineControls,
  MagazineResults,
  filterMagazinesByYear,
} from "../components/MagazineBrowser";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Convert WordPress HTML text into plain text
function plainText(html = "") {
  return new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.trim();
}

// Convert WordPress data into our existing magazine format
function formatMagazine(post) {
  const title = plainText(post.title?.rendered);

  const media = post._embedded?.["wp:featuredmedia"]?.[0];

  const month =
    MONTHS.find((item) =>
      title.toLowerCase().includes(item.toLowerCase())
    ) ||
    MONTHS[Number(post.date.slice(5, 7)) - 1];

  const year =
    Number(title.match(/\b(?:19|20)\d{2}\b/)?.[0]) ||
    Number(post.date.slice(0, 4));

  return {
    id: String(post.id),
    slug: post.slug,
    title,
    month,
    year,
    theme: title,
    cover: media?.source_url || "",
    background: media?.source_url || "",
    content: post.content?.rendered || "",
  };
}

// Fetch all magazines from WordPress
async function fetchMagazines() {
  const options = {
    per_page: 100,
    _embed: 1,
    orderby: "date",
    order: "desc",
  };

  const first = await getData("magazine", {
    ...options,
    page: 1,
  });

  let records = [...first.data];

  for (let page = 2; page <= first.totalPages; page++) {
    const result = await getData("magazine", {
      ...options,
      page,
    });

    records.push(...result.data);
  }

  return records.map(formatMagazine);
}

// Magazine archive page
export default function Magazines() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchMagazines()
      .then((data) => {
        if (active) setIssues(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="section container">
        <PageTitle title="Magazines" />
        <div className="empty-state">
          <p>Loading magazines...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section container">
        <PageTitle title="Magazines" />
        <div className="empty-state">
          <h2>Unable to load magazines</h2>
          <p>{error}</p>
          <button
            className="button primary"
            onClick={() => window.location.reload()}
          >
            TRY AGAIN
          </button>
        </div>
      </section>
    );
  }

  return <MagazineArchive issues={issues} />;
}

// Existing search, filter and pagination layout
function MagazineArchive({ issues }) {
  const [params, setParams] = useSearchParams();

  const [view, changeView] =
    useViewPreference(MAGAZINE_VIEW_KEY);

  const query = (params.get("q") || "")
    .trim()
    .toLowerCase();

  const year = params.get("year") || "";

  const filtered = filterMagazinesByYear(issues, year)
    .filter(
      (issue) =>
        !query ||
        [issue.title, issue.theme].some((value) =>
          (value || "").toLowerCase().includes(query)
        )
    );

  const pagination = usePagination(filtered, 8);

  const changeYear = (nextYear) => {
    const next = new URLSearchParams(params);

    if (nextYear) {
      next.set("year", nextYear);
    } else {
      next.delete("year");
    }

    next.delete("page");
    setParams(next);
  };

  return (
    <section className="section container magazine-archive-page">
      <PageTitle
        title="Magazines"
        description="Browse the monthly editions of Calcutta Chronicle."
      />

      <div className="archive-toolbar">
        <span aria-live="polite">
          {filtered.length}{" "}
          {filtered.length === 1 ? "issue" : "issues"}
        </span>

        <div className="magazine-archive-controls">
          <ArchiveSearch placeholder="Search issues..." />

          <MagazineControls
            issues={issues}
            year={year}
            onYearChange={changeYear}
            view={view}
            onViewChange={changeView}
          />
        </div>
      </div>

      {pagination.shown.length ? (
        <MagazineResults
          issues={pagination.shown}
          view={view}
          archive
        />
      ) : (
        <div className="empty-state">
          <h2>No issues found</h2>
          <p>Try a different year or search term.</p>

          <Link to="/magazines" className="button outline">
            CLEAR FILTERS
          </Link>
        </div>
      )}

      <Pagination
        {...pagination}
        total={filtered.length}
      />
    </section>
  );
}

// Individual magazine page
export function MagazineIssue() {
  const { id } = useParams();

  // Preserve existing static homepage links temporarily
  if (id.startsWith("issue-")) {
    const issue = legacyIssues.find((item) => item.id === id);
    return <IssueDetail issue={issue} />;
  }

  return <RemoteMagazineIssue key={id} id={id} />;
}

function RemoteMagazineIssue({ id }) {
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getData(`magazine/${id}`, { _embed: 1 })
      .then(({ data }) => {
        if (active) setIssue(formatMagazine(data));
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container section empty-state">
        <p>Loading magazine...</p>
      </div>
    );
  }

  return <IssueDetail issue={issue} error={error} />;
}

function IssueDetail({ issue, error }) {
  if (!issue) {
    return (
      <div className="container section empty-state">
        <h1>{error ? "Unable to load issue" : "Issue not found"}</h1>

        <Link to="/magazines" className="button primary">
          ALL MAGAZINES
        </Link>
      </div>
    );
  }

  return (
    <section className="container section">
      <PageTitle
        title={issue.title}
        crumb={{
          label: "Magazines",
          to: "/magazines",
        }}
      />

      <div className="issue-detail">
        <div className="detail-cover">
          <Cover issue={issue} />
        </div>

        <div>
          <span className="eyebrow">
            Calcutta Chronicle
          </span>

          <h2>{issue.theme}</h2>

          <p>
            Discover our monthly magazine celebrating
            the culture, heritage and people of the city
            of joy.
          </p>

          <Link
            to="/subscription"
            className="button primary"
          >
            SUBSCRIBE
          </Link>{" "}

          <Link
            to="/magazines"
            className="button outline"
          >
            ALL ISSUES
          </Link>
        </div>
      </div>
    </section>
  );
}