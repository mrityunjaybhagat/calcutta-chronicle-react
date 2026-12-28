import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getData } from "../api/wordpress";

import SectionHeading from "../components/SectionHeading";

import {
  CategoryCard,
  StoryCard,
  Cover,
} from "../components/Cards";

import ViewToggle, {
  ARTICLE_VIEW_KEY,
  MAGAZINE_VIEW_KEY,
  useViewPreference,
} from "../components/ViewToggle";

import { MagazineResults } from "../components/MagazineBrowser";

import "./Home.css";

const PLACEHOLDER = "/images/placeholder.svg";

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

// Convert WordPress HTML text to plain text.
function plainText(html = "") {
  return new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.trim();
}

// Fetch categories.
async function fetchCategories() {
  const { data } = await getData("categories", {
    per_page: 100,
    orderby: "name",
    order: "asc",
  });

  return data
    .filter((item) => item.slug !== "uncategorized")
    .map((item) => ({
      id: item.id,
      name: plainText(item.name),
      slug: item.slug,
      count: item.count,
      image: item.image_url || PLACEHOLDER,
    }));
}

// Fetch recent posts.
async function fetchRecentPosts() {
  const { data } = await getData("posts", {
    per_page: 10,
    _embed: 1,
    orderby: "date",
    order: "desc",
  });

  return data
    .map((post) => {
      const media =
        post._embedded?.["wp:featuredmedia"]?.[0];

      const terms =
        post._embedded?.["wp:term"]?.flat() || [];

      const category = terms.find(
        (item) =>
          item.taxonomy === "category" &&
          item.slug !== "uncategorized"
      );

      // Skip posts without a usable category link.
      if (!category) {
        return null;
      }

      return {
        id: post.id,
        title: plainText(post.title?.rendered),
        slug: `${category.slug}/${post.slug}`,
        category: plainText(category.name),
        categorySlug: category.slug,

        image:
          media?.media_details?.sizes?.medium_large
            ?.source_url ||
          media?.source_url ||
          PLACEHOLDER,

        excerpt: plainText(post.excerpt?.rendered),
        date: post.date,
      };
    })
    .filter(Boolean)
    .slice(0, 3);
}

// Fetch latest magazines.
async function fetchMagazines() {
  const { data } = await getData("magazine", {
    per_page: 4,
    _embed: 1,
    orderby: "date",
    order: "desc",
  });

  return data.map((post) => {
    const title = plainText(post.title?.rendered);

    const media =
      post._embedded?.["wp:featuredmedia"]?.[0];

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
      cover: media?.source_url || PLACEHOLDER,
      content: post.content?.rendered || "",
    };
  });
}

// Load each homepage section independently.
function useHomeData(fetchData) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchData()
      .then((result) => {
        if (active) {
          setData(result);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [fetchData]);

  return { data, loading, error };
}

export default function Home() {
  const categoryResult = useHomeData(fetchCategories);
  const postResult = useHomeData(fetchRecentPosts);
  const magazineResult = useHomeData(fetchMagazines);

  const categories = categoryResult.data;
  const recentStories = postResult.data;
  const issues = magazineResult.data;

  const latestIssue = issues[0];

  const [postView, setPostView] =
    useViewPreference(ARTICLE_VIEW_KEY);

  const [magazineView] =
    useViewPreference(MAGAZINE_VIEW_KEY);

  return (
    <div className="home-page">

      {/* Hero */}
      <section
        className="hero"
        aria-label="The city of Calcutta"
      >
        <img
          src="/images/hero.webp"
          onError={(e) => {
            const fallback = "/images/hero-fallback.webp";

            if (
              e.currentTarget.getAttribute("src") !== fallback
            ) {
              e.currentTarget.src = fallback;
            }
          }}
          alt="Green Maidan and the Kolkata skyline"
        />
      </section>

      {/* Popular Stories */}
      <section className="section container popular-section">

        <SectionHeading
          eyebrow="Tales of Calcutta"
          title="Popular Stories"
        />

        {categoryResult.loading ? (
          <div className="empty-state">
            <p>Loading categories...</p>
          </div>
        ) : categoryResult.error ? (
          <div className="empty-state">
            <p>Unable to load categories.</p>
          </div>
        ) : categories.length ? (
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No categories found.</p>
          </div>
        )}

      </section>

      {/* Latest Issue */}
      {latestIssue && (
        <section
          className="latest-section container"
          aria-labelledby="latest-heading"
        >
          <div className="latest-issue">

            <div className="latest-copy">

              <h2 id="latest-heading">Our Latest Issue</h2>

              <h3>{latestIssue.title}</h3>

              <p>
                Discover the stories that make Calcutta,
                Calcutta.
              </p>

              <div className="latest-actions">

                <Link
                  to="/subscription"
                  className="button primary"
                >
                  SUBSCRIBE NOW
                </Link>

                <Link
                  to={`/magazines/${latestIssue.id}`}
                  className="button latest-read-button"
                >
                  EXPLORE THIS ISSUE
                </Link>

              </div>

            </div>

            <Link
              to={`/magazines/${latestIssue.id}`}
              className="latest-cover"
              aria-label={`Explore ${latestIssue.title}`}
            >
              <Cover issue={latestIssue} />
            </Link>

          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="section recent-section">
        <div className="container">

          <SectionHeading
            eyebrow="From the city"
            title="Recent Posts"
          />

          <div className="home-section-toolbar">
            <ViewToggle
              view={postView}
              onChange={setPostView}
              label="Recent posts view"
            />
          </div>

          {postResult.loading ? (
            <div className="empty-state">
              <p>Loading recent posts...</p>
            </div>
          ) : postResult.error ? (
            <div className="empty-state">
              <p>Unable to load recent posts.</p>
            </div>
          ) : recentStories.length ? (
            <div
              className={
                postView === "list"
                  ? "story-archive-list"
                  : "story-grid"
              }
            >
              {recentStories.map((story) => (
                <StoryCard
                  key={story.id}
                  story={story}
                  excerpt
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No recent posts found.</p>
            </div>
          )}

          <div className="center-action">
            <Link
              to="/recent-posts"
              className="button outline"
            >
              VIEW ALL POSTS
            </Link>
          </div>

        </div>
      </section>

      {/* Magazines */}
      <section className="section magazines-section">
        <div className="container">

          <SectionHeading
            eyebrow="Our Latest Issues"
            title="Magazines"
          />

          {magazineResult.loading ? (
            <div className="empty-state">
              <p>Loading magazines...</p>
            </div>
          ) : magazineResult.error ? (
            <div className="empty-state">
              <p>Unable to load magazines.</p>
            </div>
          ) : issues.length ? (
            <MagazineResults
              issues={issues}
              view={magazineView}
            />
          ) : (
            <div className="empty-state">
              <h2>No issues found</h2>
            </div>
          )}

          <div className="center-action">
            <Link
              to="/magazines"
              className="button primary"
            >
              VIEW ALL MAGAZINES
            </Link>
          </div>

        </div>
      </section>

      {/* Membership */}
      <section
        className="container membership-section"
        aria-labelledby="membership-heading"
      >
        <div className="membership-cta">

          <div>
            <h2 id="membership-heading">
              Become a Member
            </h2>

            <p>
              Stay connected to the stories, culture and
              heritage of the city you love.
            </p>
          </div>

          <Link
            to="/membership"
            className="button primary"
          >
            EXPLORE MEMBERSHIP
          </Link>

        </div>
      </section>

    </div>
  );
}