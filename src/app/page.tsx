import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategorySlider from '@/components/CategorySlider';
import Services from '@/components/Services';
import FeaturedProviders from '@/components/FeaturedProviders';
import Testimonials from '@/components/Testimonials';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CategorySlider />
      <Services />
      <FeaturedProviders />
      <Testimonials />
      <HowItWorks />
      <FAQ />
      <Footer />
    </main>
  );
}
