import { Nav }        from "./components/nav";
import { Hero }       from "./components/hero";
import { TrustBar }   from "./components/trust-bar";
import { Services }   from "./components/services";
import { FlooringCarousel } from "./components/flooring-carousel";
import { About }      from "./components/about";
import { WhyChoose }  from "./components/why-choose";
import { Reviews }    from "./components/reviews";
import { Process }    from "./components/process";
import { CTA }        from "./components/cta";
import { Footer }     from "./components/footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <FlooringCarousel />
      <About />
      <WhyChoose />
      <Reviews />
      <Process />
      <CTA />
      <Footer />
    </main>
  );
}
