import { createFileRoute } from "@tanstack/react-router";
import { Scorecard } from "@/components/views/Scorecard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Executive Scorecard — AFP Portfolio Intelligence" },
      { name: "description", content: "BlackRock RRR, AUM and NNB across the AFP institutional market." },
      { property: "og:title", content: "Executive Scorecard \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "BlackRock RRR, AUM and NNB across the AFP institutional market." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Scorecard />;
}
