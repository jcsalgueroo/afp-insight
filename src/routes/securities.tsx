import { createFileRoute } from "@tanstack/react-router";
import { Securities } from "@/components/views/Securities";

export const Route = createFileRoute("/securities")({
  head: () => ({
    meta: [
      { title: "Security Detail — AFP Portfolio Intelligence" },
      { name: "description", content: "Full holdings ledger with sortable, searchable detail." },
      { property: "og:title", content: "Security Detail \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Full holdings ledger with sortable, searchable detail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Securities,
});