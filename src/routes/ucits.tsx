import { createFileRoute } from "@tanstack/react-router";
import { UcitsSnapshot } from "@/components/views/UcitsSnapshot";

export const Route = createFileRoute("/ucits")({
  head: () => ({
    meta: [
      { title: "UCITS Snapshot — AFP Portfolio Intelligence" },
      {
        name: "description",
        content:
          "US (US-domiciled) vs UCITS (IE/LU-domiciled) composition, flows and manager share across AFPs.",
      },
      { property: "og:title", content: "UCITS Snapshot \u2014 AFP Portfolio Intelligence" },
      { property: "og:description", content: "US (US-domiciled) vs UCITS (IE/LU-domiciled) composition, flows and manager share across AFPs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UcitsSnapshot,
});
