import { createFileRoute } from "@tanstack/react-router";
import { Targets } from "@/components/views/Targets";

export const Route = createFileRoute("/targets")({
  head: () => ({
    meta: [
      { title: "Targets — AFP Portfolio Intelligence" },
      { name: "description", content: "Displacement opportunities across AFPs." },
      { property: "og:title", content: "Targets \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Displacement opportunities across AFPs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Targets,
});
