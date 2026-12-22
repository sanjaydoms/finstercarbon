import { Fragment, useState, useEffect, useLayoutEffect, useRef } from "react";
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
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { BlogArticlePage } from "./pages/BlogArticlePage";
import { CsrPage } from "./pages/CsrPage";
import { LegalPage } from "./pages/LegalPage";
import { findArticle } from "./data/articles";
import { productDetails, type ProductSlug } from "./data/productDetails";

const productSlugs = Object.keys(productDetails) as ProductSlug[];
const detailSlug = (raw: string) =>
  productSlugs.find((slug) => raw === `products/${slug}` || raw.startsWith(`products/${slug}#`));

// "blog/<slug>" opens that article; anything else under "blog" opens the list
const blogRoute = (raw: string) => (findArticle(raw.slice(5)) ? `blog:${raw.slice(5)}` : "blog");

const pageLabels: Record<string, string> = {
  home: "Finster Carbon",
  about: "About Us",
  products: "Products",
  rcb: "Recovered Carbon Black",
  sustainability: "Sustainability",
  events: "Events",
  csr: "Community & CSR",
  blog: "Blog",
  contact: "Contact Us",
  "privacy-policy": "Privacy Policy",
  terms: "Terms & Conditions",
};
const labelFor = (route: string) =>
  route.startsWith("product:")
    ? `${productDetails[route.slice(8) as ProductSlug].title} ${productDetails[route.slice(8) as ProductSlug].accent}`
    : pageLabels[route.split(":")[0]] ?? pageLabels.home;

// Contact links land on the enquiry form itself; every other page opens at the top
const scrollToStart = (route: string, behavior: ScrollBehavior) => {
  const form = route === "contact" ? document.getElementById("form") : null;
  if (form) form.scrollIntoView({ block: "start", behavior });
  else window.scrollTo({ top: 0, behavior });
};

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
    if (raw.startsWith("blog")) return blogRoute(raw);
    return raw;
  });
  // Route being navigated to; it is shown once the curtain covers the old page
  const [nextRoute, setNextRoute] = useState(currentRoute);
  const nextRouteRef = useRef(currentRoute);

  const showNextPage = () => {
    setCurrentRoute(nextRouteRef.current);
    mainRef.current?.focus({ preventScroll: true });
  };

  // Position the new page before it is painted (not on first load, which keeps the browser's own position)
  const shownRouteRef = useRef(currentRoute);
  useLayoutEffect(() => {
    if (shownRouteRef.current === currentRoute) return;
    shownRouteRef.current = currentRoute;
    scrollToStart(currentRoute, "instant");
  }, [currentRoute]);

  useEffect(() => {
    const goTo = (route: string) => {
      if (route === nextRouteRef.current) {
        scrollToStart(route, reduce ? "instant" : "smooth");
        return;
      }
      nextRouteRef.current = route;
      setNextRoute(route);
      // Animations don't run in a hidden tab, so switch straight away there
      if (reduce || document.hidden) showNextPage();
      // A transition already under way finishes first; onRevealed then starts the next one
      else setCurtain((phase) => (phase === "idle" ? "cover" : phase));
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
        goTo(blogRoute(raw));
      } else if (raw.startsWith("contact")) {
        goTo("contact");
      } else if (raw === "csr" || raw === "privacy-policy" || raw === "terms") {
        goTo(raw);
      } else if (!raw || raw === "home" || raw === "top") {
        goTo("home");
      }
    };

    // Clicking a link to the page already in the address bar fires no hashchange
    const handleClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest("a")?.getAttribute("href");
      if (href === window.location.hash && (href.startsWith("#/") || href === "#contact")) handleHashChange();
    };

    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleClick);
    };
  }, [reduce]);

  const renderCurrentPage = () => {
    if (currentRoute.startsWith("product:")) {
      return <ProductDetailPage slug={currentRoute.slice(8) as ProductSlug} />;
    }
    const article = currentRoute.startsWith("blog:") && findArticle(currentRoute.slice(5));
    if (article) return <BlogArticlePage article={article} />;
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
      case "csr":
        return <CsrPage />;
      case "privacy-policy":
      case "terms":
        return <LegalPage slug={currentRoute} />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#120224] font-sans antialiased text-white selection:bg-[#7c3aed] selection:text-white overflow-x-clip flex flex-col justify-between">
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
        onRevealed={() => setCurtain(nextRouteRef.current === shownRouteRef.current ? "idle" : "cover")}
      />

      {/* Global Persistent Sticky Header */}
      <Header green={currentRoute.startsWith("sustainability")} />

      {/* Dynamic Page Content */}
      <main ref={mainRef} tabIndex={-1} className="flex-1 w-full outline-none">
        <PageReadyContext.Provider value={!showPreloader && curtain !== "cover"}>
          <Fragment key={currentRoute}>{renderCurrentPage()}</Fragment>
        </PageReadyContext.Provider>
      </main>

      {/* Global Architectural Footer */}
      <Footer green={currentRoute.startsWith("sustainability")} />
    </div>
  );
}
