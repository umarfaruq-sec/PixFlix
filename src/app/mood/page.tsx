import { popular } from "@/lib/tmdb";
import { Title } from "@/components/Poster";
import MoodPicker from "@/components/MoodPicker";

export default async function Mood() {
  return (
    <div>
      <Title sub="Pick a vibe and get 3 movies.">What&apos;s the vibe tonight?</Title>
      <MoodPicker movies={await popular()} />
    </div>
  );
}
