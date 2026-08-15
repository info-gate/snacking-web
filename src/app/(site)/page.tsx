import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { WhySplit } from "@/components/site/WhySplit";
import { CategoryTiles } from "@/components/site/CategoryTiles";
import { FinalCTA } from "@/components/site/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <WhySplit />
      <CategoryTiles />
      <FinalCTA />
    </>
  );
}
