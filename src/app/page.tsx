import { About } from "@/components/About";
import { Counter } from "@/components/Counter";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Provenance } from "@/components/Provenance";
import { Reveals } from "@/components/Reveals";
import { Reviews } from "@/components/Reviews";
import { Seasons } from "@/components/Seasons";
import { Visit } from "@/components/Visit";
import { reviews, shop } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ButcherShop",
  name: shop.name,
  alternateName: shop.familyName,
  legalName: shop.legalName,
  description: "Family butchers and delicatessen on Market Place, Southwold. Locally reared Suffolk meat.",
  image: "/images/shopfront.jpg",
  telephone: "+441502722104",
  email: shop.email,
  priceRange: "££",
  foundingDate: "2013",
  address: {
    "@type": "PostalAddress",
    streetAddress: shop.street,
    addressLocality: shop.town,
    addressRegion: shop.county,
    postalCode: shop.postcode,
    addressCountry: "GB",
  },
  geo: { "@type": "GeoCoordinates", latitude: shop.coords.lat, longitude: shop.coords.lng },
  hasMap: shop.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: shop.rating.score, reviewCount: shop.rating.count },
  review: reviews.slice(0, 3).map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.who },
    reviewBody: r.quote,
  })),
  sameAs: shop.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <About />
        <Counter />
        <Provenance />
        <Seasons />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}
