import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "../site/pages/LegalPage.jsx";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | DataLens" },
      { name: "description", content: "DataLens Privacy Policy." },
      { property: "og:title", content: "Privacy Policy | DataLens" },
      { property: "og:description", content: "DataLens Privacy Policy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Privacy Policy" />,
});
