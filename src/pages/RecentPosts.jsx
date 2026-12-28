import { categories, stories, recentStories } from "../data/content";
import StoryArchive from "../components/StoryArchive";

const recentIds = new Set(recentStories.map((story) => story.id));

const posts = [
  ...recentStories,
  ...stories.filter((story) => !recentIds.has(story.id)),
];

export default function RecentPosts() {
  return (
    <StoryArchive
      title="Recent Posts"
      stories={posts}
      categories={categories}
      clearPath="/recent-posts"
      searchPlaceholder="Search posts..."
      showExcerpt
    />
  );
}
