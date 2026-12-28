import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getData } from "../api/wordpress";
import StoryArchive from "../components/StoryArchive";

function plainText(html = "") {
  return new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.trim();
}

export default function Category() {
  const { category: slug } = useParams();

  return <CategoryArchive key={slug} slug={slug} />;
}

function CategoryArchive({ slug }) {
  const [category, setCategory] = useState(null);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchCategory = async () => {
      try {
        // 1. Find the category by its WordPress slug.
        const categoryResult = await getData("categories", {
          slug: slug,
        });

        const currentCategory = categoryResult.data[0];

        if (!currentCategory) {
          return;
        }

        const categoryName = plainText(currentCategory.name);

        // 2. Fetch posts using the WordPress category ID.
        const options = {
          categories: currentCategory.id,
          per_page: 100,
          _embed: 1,
          orderby: "date",
          order: "desc",
        };

        const first = await getData("posts", {
          ...options,
          page: 1,
        });

        let records = [...first.data];

        // Fetch additional pages, if available.
        for (let page = 2; page <= first.totalPages; page++) {
          const result = await getData("posts", {
            ...options,
            page,
          });

          records.push(...result.data);
        }

        // 3. Convert WordPress posts into our StoryCard format.
        const formatted = records.map((post) => {
          const media =
            post._embedded?.["wp:featuredmedia"]?.[0];

          return {
            id: post.id,
            title: plainText(post.title?.rendered),
            slug: `${currentCategory.slug}/${post.slug}`,
            category: categoryName,
            categorySlug: currentCategory.slug,
            image:
              media?.media_details?.sizes?.medium_large?.source_url ||
              media?.source_url ||
              currentCategory.image_url ||
              "/images/hero.webp",
            excerpt: plainText(post.excerpt?.rendered),
            date: post.date,
          };
        });

        if (active) {
          setCategory({
            id: currentCategory.id,
            name: categoryName,
            slug: currentCategory.slug,
          });

          setStories(formatted);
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

    fetchCategory();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container section empty-state">
        <p>Loading articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container section empty-state">
        <h1>Unable to load articles</h1>
        <p>{error}</p>

        <Link to="/tales" className="button primary">
          BROWSE STORIES
        </Link>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container section empty-state">
        <h1>Category not found</h1>

        <Link to="/tales" className="button primary">
          BROWSE STORIES
        </Link>
      </div>
    );
  }

  return (
    <StoryArchive
      title={category.name}
      crumb={{ label: "Tales", to: "/tales" }}
      stories={stories}
      clearPath={`/tales/${category.slug}`}
    />
  );
}