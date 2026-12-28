import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";

import { getData } from "../api/wordpress";
import PageTitle from "../components/PageTitle";
import { StoryCard } from "../components/Cards";
import Icon from "../components/Icons";

function plainText(html = "") {
  return new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.trim();
}

export default function Article() {
  const { category, slug } = useParams();

  return (
    <ArticleDetail
      key={`${category}/${slug}`}
      categorySlug={category}
      slug={slug}
    />
  );
}

function ArticleDetail({ categorySlug, slug }) {
  const [story, setStory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [related, setRelated] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const fetchArticle = async () => {
      try {
        // 1. Fetch categories for the sidebar.
        const categoryResult = await getData("categories", {
          per_page: 100,
          orderby: "name",
          order: "asc",
        });

        const formattedCategories = categoryResult.data
          .filter((item) => item.slug !== "uncategorized")
          .map((item) => ({
            id: item.id,
            name: plainText(item.name),
            slug: item.slug,
          }));

        const currentCategory = formattedCategories.find(
          (item) => item.slug === categorySlug
        );

        if (!currentCategory) {
          return;
        }

        // 2. Fetch the individual WordPress post.
        const postResult = await getData("posts", {
          slug: slug,
          categories: currentCategory.id,
          per_page: 1,
          _embed: 1,
        });

        const post = postResult.data[0];

        if (!post) {
          return;
        }

        const formattedStory = {
          id: post.id,
          title: plainText(post.title?.rendered),
          slug: post.slug,
          category: currentCategory.name,
          categorySlug: currentCategory.slug,
          author:
            post._embedded?.author?.[0]?.name ||
            "Calcutta Chronicle",
          date: post.date,
          content: DOMPurify.sanitize(
            post.content?.rendered || ""
          ),
        };

        if (!active) return;

        setStory(formattedStory);
        setCategories(formattedCategories);

        // 3. Fetch three related posts from the same category.
        try {
          const relatedResult = await getData("posts", {
            categories: currentCategory.id,
            exclude: post.id,
            per_page: 3,
            _embed: 1,
            orderby: "date",
            order: "desc",
          });

          const formattedRelated = relatedResult.data.map(
            (item) => {
              const media =
                item._embedded?.["wp:featuredmedia"]?.[0];

              return {
                id: item.id,
                title: plainText(item.title?.rendered),
                slug: `${currentCategory.slug}/${item.slug}`,
                category: currentCategory.name,
                categorySlug: currentCategory.slug,
                image:
                  media?.media_details?.sizes?.medium_large
                    ?.source_url ||
                  media?.source_url ||
                  "/images/placeholder.svg",
                excerpt: plainText(item.excerpt?.rendered),
              };
            }
          );

          if (active) {
            setRelated(formattedRelated);
          }
        } catch (err) {
          console.error("Unable to load related stories", err);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchArticle();

    return () => {
      active = false;
    };
  }, [categorySlug, slug]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (query.trim()) {
      navigate(
        `/kaleidoscope?q=${encodeURIComponent(query.trim())}`
      );
    }
  };

  if (loading) {
    return (
      <div className="container section empty-state">
        <p>Loading article...</p>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="container section empty-state">

        <h1>
          {error ? "Unable to load article" : "Story not found"}
        </h1>

        {error && <p>{error}</p>}

        <Link to="/tales" className="button primary">
          BROWSE STORIES
        </Link>

      </div>
    );
  }

  return (
    <section className="section container article-page">

      <div className="article-layout">

        {/* Main article */}
        <article className="article-content">

          <PageTitle
            title={story.title}
            crumb={{
              label: story.category,
              to: `/tales/${story.categorySlug}`,
            }}
          />

          <div className="article-meta">
            By {story.author}
            {" · "}
            {new Date(story.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>

          {/* Original WordPress article content */}
          <div
            className="article-body"
            style={{ marginTop: "24px" }}
            dangerouslySetInnerHTML={{
              __html: story.content,
            }}
          />

          <Link
            to={`/tales/${story.categorySlug}`}
            className="button outline"
          >
            BACK TO {story.category.toUpperCase()}
          </Link>

        </article>

        {/* Sidebar */}
        <aside className="article-sidebar">

          <section className="sidebar-card">

            <h3>Search Blog</h3>

            <form
              onSubmit={handleSearch}
              className="search-input"
            >
              <input
                type="search"
                placeholder="Search..."
                aria-label="Search blog"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
              />

              <button type="submit" aria-label="Search">
                <Icon name="search" size={18} />
              </button>

            </form>

          </section>

          <section className="sidebar-card">

            <h3>Categories</h3>

            <ul>
              {categories.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/tales/${item.slug}`}
                    className={
                      item.slug === categorySlug
                        ? "current"
                        : ""
                    }
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

          </section>

        </aside>

      </div>

      {/* Related stories */}
      {related.length > 0 && (
        <section className="related">

          <h2>Related Stories</h2>

          <div className="story-grid">
            {related.map((item) => (
              <StoryCard
                key={item.id}
                story={item}
              />
            ))}
          </div>

        </section>
      )}

    </section>
  );
}