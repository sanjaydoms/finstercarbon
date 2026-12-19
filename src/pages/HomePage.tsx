import { HeroVideoGrid } from "../components/HeroVideoGrid";
import { About } from "../components/About";
import { Products } from "../components/Products";
import { CircularProcess } from "../components/CircularProcess";
import { Approach } from "../components/Approach";
import { Engineering } from "../components/Engineering";
import { BrandStatement } from "../components/BrandStatement";
import { Capabilities } from "../components/Capabilities";
import { Partnerships } from "../components/Partnerships";
import { FinalCta } from "../components/FinalCta";

export function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroVideoGrid />
      {/* 2. About Us */}
      <About />
      {/* 2.5. Our Products / Materials */}
      <Products />
      {/* 2.8. The Finster Carbon Circular Process */}
      <CircularProcess />
      {/* 3. Our Approach */}
      <Approach />
      {/* 4. Engineering & Operations */}
      <Engineering />
      {/* 5. Brand Statement */}
      <BrandStatement />
      {/* 6. Capabilities */}
      <Capabilities />
      {/* 7. Partnerships */}
      <Partnerships />
      {/* 8. Customer Testimonials: removed until the client supplies real, approved testimonials */}
      {/* 9. Contact (Final CTA) */}
      <FinalCta
        heading="Let's Shape What's Next."
        text="The future of industry depends on how we approach the resources, processes, and possibilities in front of us. Start a conversation with Finster Carbon to explore how we can move forward together."
        href="#/contact"
        label="Contact Our Team"
      />
    </>
  );
}

