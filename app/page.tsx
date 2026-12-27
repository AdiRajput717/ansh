import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Capabilities } from "@/components/Capabilities";
import { Process } from "@/components/Process";
import { Products } from "@/components/Products";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { Packaging } from "@/components/Packaging";
import { Quality } from "@/components/Quality";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <ProductCatalogue />
        <Capabilities />
        <Packaging />
        <Quality />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
