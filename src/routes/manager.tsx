import { createFileRoute } from "@tanstack/react-router";
import { ManagerDeepDive } from "@/components/views/ManagerDeepDive";

export const Route = createFileRoute("/manager")({
  head: () => ({
    meta: [
      { title: "Manager Deep Dive — AFP Portfolio Intelligence" },
      { name: "description", content: "Per-manager AUM, NNB and RRR analytics across AFPs." },
      { property: "og:title", content: "Manager Deep Dive \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Per-manager AUM, NNB and RRR analytics across AFPs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ManagerDeepDive,
});