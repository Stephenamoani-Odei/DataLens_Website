import { createFileRoute } from "@tanstack/react-router";
import Hero from "../site/sections/Hero.jsx";
import About from "../site/sections/About.jsx";
import Solutions from "../site/sections/Solutions.jsx";
import Products from "../site/sections/Products.jsx";
import Industries from "../site/sections/Industries.jsx";
import WhyChooseUs from "../site/sections/WhyChooseUs.jsx";
import Process from "../site/sections/Process.jsx";
import Portfolio from "../site/sections/Portfolio.jsx";
import Testimonials from "../site/sections/Testimonials.jsx";
import Insights from "../site/sections/Insights.jsx";
import Contact from "../site/sections/Contact.jsx";

const title = "DataLens | Innovative Software Products & Digital Solutions";
const description =
  "DataLens provides innovative software products, custom software development and digital solutions that help businesses improve efficiency, simplify operations and grow through technology.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: "See Beyond Data. Build Beyond Limits." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "DataLens",
          slogan: "See Beyond Data. Build Beyond Limits.",
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Solutions />
      <Products />
      <Industries />
      <WhyChooseUs />
      <Process />
      <Portfolio />
      <Testimonials />
      <Insights />
      <Contact />
    </main>
  );
}
