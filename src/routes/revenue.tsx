import { createFileRoute } from "@tanstack/react-router";
import { RevenueFeeAnalytics } from "@/components/views/RevenueFeeAnalytics";

export const Route = createFileRoute("/revenue")({
  head: () => ({
    meta: [
      { title: "Revenue & Fees Analytics — AFP Portfolio Intelligence" },
      {
        name: "description",
        content: "Fee economics, RRR and competitive positioning across managers and AFPs.",
      },
      { property: "og:title", content: "Revenue & Fees Analytics \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "Fee economics, RRR and competitive positioning across managers and AFPs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RevenueFeeAnalytics,
});