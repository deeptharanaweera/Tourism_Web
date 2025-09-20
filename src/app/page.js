import Footer from "@/components/Footer";
import Hero from "@/components/HomePage/Hero";
import Metrics from "@/components/HomePage/Metrics";
import Pricing from "@/components/HomePage/Pricing";
import Reviews from "@/components/HomePage/Reviews";
import Services from "@/components/HomePage/Services";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      
      <Hero/>
      <Services/>
      <Pricing/>
      <Reviews/>
      <Metrics/>
      <Footer />
    </div>
  );
}
