import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProductsPage } from "./pages/ProductsPage";
import { RcbProductPage } from "./pages/RcbProductPage";
import { SustainabilityPage } from "./pages/SustainabilityPage";
import { EventsPage } from "./pages/EventsPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { ProductDetailPage, productDetails, type ProductSlug } from "./pages/ProductDetailPage";

const productSlugs = Object.keys(productDetails) as ProductSlug[];
const detailSlug = (raw: string) =>
  productSlugs.find((slug) => raw === `products/${slug}` || raw.startsWith(`products/${slug}#`));

export function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const raw = window.location.hash.replace(/^#\/?/, "") || "home";
    if (raw.startsWith("products/rcb") || raw.startsWith("rcb")) return "rcb";
    const slug = detailSlug(raw);
    if (slug) return `product:${slug}`;
    return raw;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const raw = window.location.hash.replace(/^#\/?/, "");
      // Clean up anchor targets like "#top" or "#specs" on the current page
      if (raw.startsWith("products/rcb") || raw.startsWith("rcb")) {
        setCurrentRoute("rcb");
      } else if (detailSlug(raw)) {
        setCurrentRoute(`product:${detailSlug(raw)}`);
      } else if (raw.startsWith("about")) {
        setCurrentRoute("about");
      } else if (raw.startsWith("products")) {
        setCurrentRoute("products");
      } else if (raw.startsWith("sustainability")) {
        setCurrentRoute("sustainability");
      } else if (raw.startsWith("events")) {
        setCurrentRoute("events");
      } else if (raw.startsWith("blog")) {
        setCurrentRoute("blog");
      } else if (raw.startsWith("contact")) {
        setCurrentRoute("contact");
      } else if (!raw || raw === "home" || raw === "top") {
        setCurrentRoute("home");
      }

      // If switching to a main page, scroll to top
      if (raw === "" || raw === "/" || ["about", "products", "rcb", "products/rcb", ...productSlugs.map((slug) => `products/${slug}`), "sustainability", "events", "blog", "contact"].includes(raw)) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderCurrentPage = () => {
    if (currentRoute.startsWith("product:")) {
      return <ProductDetailPage slug={currentRoute.slice(8) as ProductSlug} />;
    }
    switch (currentRoute) {
      case "about":
        return <AboutPage />;
      case "rcb":
        return <RcbProductPage />;
      case "products":
        return <ProductsPage />;
      case "sustainability":
        return <SustainabilityPage />;
      case "events":
        return <EventsPage />;
      case "blog":
        return <BlogPage />;
      case "contact":
        return <ContactPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#120224] font-sans antialiased text-white selection:bg-[#7c3aed] selection:text-white overflow-x-hidden flex flex-col justify-between">
      {/* Molecular Intro Preloader (unmounts completely after reveal) */}
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      {/* Global Persistent Sticky Header */}
      <Header />

      {/* Dynamic Page Content */}
      <main className="flex-1 w-full">
        {renderCurrentPage()}
      </main>

      {/* Global Architectural Footer */}
      <Footer />
    </div>
  );
}
