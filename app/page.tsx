import Film from "@/components/Film";
import Hero from "@/components/Hero";
import HowToUse from "@/components/HowToUse";
import Ingredients from "@/components/Ingredients";
import Range from "@/components/Range";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Ingredients />
      <Range />
      <Film />
      <HowToUse />
      <Reviews />
    </>
  );
}
