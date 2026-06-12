import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Property } from "@/components/Property";
import { Destination } from "@/components/Destination";
import { Vision } from "@/components/Vision";
import { Investment } from "@/components/Investment";
import { Operators } from "@/components/Operators";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/**
 * Palette variant — "Vembanad Forest" (the client's original green + gold brief).
 * Identical site, identical content; only the palette differs. The `.theme-forest`
 * wrapper (see globals.css) remaps the design tokens to deep forest-green + gold +
 * cream. Default Vembanad Ivory scheme stays at "/". Compare: / vs /green
 */
export default function GreenVariant() {
  return (
    <div className="theme-forest">
      <Nav />
      <main>
        <Hero />
        <Property />
        <Destination />
        <Vision />
        <Investment />
        <Operators />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
