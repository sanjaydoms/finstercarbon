import { Fragment, useState, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Preloader, introSeen } from "./components/Preloader";
import { PageCurtain, type CurtainPhase } from "./components/PageCurtain";
import { PageReadyContext } from "./components/Reveal";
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

const pageLabels: Record<string, string> = {
  home: "Finster Carbon",
  about: "About Us",
  products: "Products",
  rcb: "Recovered Carbon Black",
  sustainability: "Sustainability",
  events: "Events",
  blog: "Blog",
  contact: "Contact Us",
};
const labelFor = (route: string) =>
  route.startsWith("product:")
    ? `${productDetails[route.slice(8) as ProductSlug].title} ${productDetails[route.slice(8) as ProductSlug].accent}`
    : pageLabels[route] ?? pageLabels.home;

export function App() {
  const reduce = useReducedMotion();
  const mainRef = useRef<HTMLElement>(null);
  const [showPreloader, setShowPreloader] = useState<boolean>(() => !introSeen());
  const [curtain, setCurtain] = useState<CurtainPhase>("idle");
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const raw = window.location.hash.replace(/^#\/?/, "") || "home";
    if (raw.startsWith("products/rcb") || raw.startsWith("rcb")) return "rcb";
    const slug = detailSlug(raw);
    if (slug) return `product:${slug}`;
    return raw;
  });
  // Route being navigated to; it is shown once the curtain covers the old page
  const [nextRoute, setNextRoute] = useState(currentRoute);
  const nextRouteRef = useRef(currentRoute);

  const showNextPage = () => {
    setCurrentRoute(nextRouteRef.current);
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const goTo = (route: string) => {
      if (route === nextRouteRef.current) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      nextRouteRef.current = route;
      setNextRoute(route);
      // Animations don't run in a hidden tab, so switch straight away there
      if (reduce || document.hidden) showNextPage();
      else setCurtain("cover");
    };

    const handleHashChange = () => {
      const raw = window.location.hash.replace(/^#\/?/, "");
      // Clean up anchor targets like "#top" or "#specs" on the current page
      if (raw.startsWith("products/rcb") || raw.startsWith("rcb")) {
        goTo("rcb");
      } else if (detailSlug(raw)) {
        goTo(`product:${detailSlug(raw)}`);
      } else if (raw.startsWith("about")) {
        goTo("about");
      } else if (raw.startsWith("products")) {
        goTo("products");
      } else if (raw.startsWith("sustainability")) {
        goTo("sustainability");
      } else if (raw.startsWith("events")) {
        goTo("events");
      } else if (raw.startsWith("blog")) {
        goTo("blog");
      } else if (raw.startsWith("contact")) {
        goTo("contact");
      } else if (!raw || raw === "home" || raw === "top") {
        goTo("home");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [reduce]);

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

      {/* Page-to-page transition */}
      <PageCurtain
        phase={curtain}
        label={labelFor(nextRoute)}
        onCovered={() => {
          showNextPage();
          // Let the new page paint under the curtain before lifting it
          requestAnimationFrame(() => requestAnimationFrame(() => setCurtain("reveal")));
        }}
        onRevealed={() => setCurtain("idle")}
      />

      {/* Global Persistent Sticky Header */}
      <Header />

      {/* Dynamic Page Content */}
      <main ref={mainRef} tabIndex={-1} className="flex-1 w-full outline-none">
        <PageReadyContext.Provider value={!showPreloader && curtain !== "cover"}>
          <Fragment key={currentRoute}>{renderCurrentPage()}</Fragment>
        </PageReadyContext.Provider>
      </main>

      {/* Global Architectural Footer */}
      <Footer />
    </div>
  );
}
