import { categories, stories } from "../data/content";
import StoryArchive from "../components/StoryArchive";

export default function Kaleidoscope() {
  return (
    <StoryArchive
      title="Kaleidoscope"
      description="Discover the people, places and stories that bring the city to life."
      stories={stories}
      categories={categories}
      clearPath="/kaleidoscope"
    />
  );
}
