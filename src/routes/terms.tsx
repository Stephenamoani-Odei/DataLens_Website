import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "../site/pages/LegalPage.jsx";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | DataLens" },
      { name: "description", content: "DataLens Terms and Conditions." },
      { property: "og:title", content: "Terms and Conditions | DataLens" },
      { property: "og:description", content: "DataLens Terms and Conditions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Terms and Conditions" />,
});
