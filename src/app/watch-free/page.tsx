import { SAMPLE } from "@/lib/sample";
import { Grid, Title } from "@/components/Poster";

export default function WatchFree() {
  return (
    <div>
      <Title sub="Legal, free movies that play right on Pixflix. The player is built in Phase 5.">Watch Free</Title>
      <Grid items={SAMPLE} />
    </div>
  );
}
