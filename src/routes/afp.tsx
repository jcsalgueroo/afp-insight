import { createFileRoute } from "@tanstack/react-router";
import { AFPDeepDive } from "@/components/views/AFPDeepDive";

export const Route = createFileRoute("/afp")({
  head: () => ({
    meta: [
      { title: "AFP Deep Dive — AFP Portfolio Intelligence" },
      { name: "description", content: "Per-AFP composition and displacement opportunities." },
      { property: "og:title", content: "AFP Deep Dive \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Per-AFP composition and displacement opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AFPDeepDive,
});