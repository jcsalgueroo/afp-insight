import { createFileRoute } from "@tanstack/react-router";
import { PerformanceAnalytics } from "@/components/views/PerformanceAnalytics";

export const Route = createFileRoute("/performance")({
  head: () => ({
    meta: [
      { title: "Performance Analytics — AFP Portfolio Intelligence" },
      { name: "description", content: "Cumulative and cross-sectional portfolio performance across AFPs." },
      { property: "og:title", content: "Performance Analytics \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Cumulative and cross-sectional portfolio performance across AFPs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PerformanceAnalytics,
});
