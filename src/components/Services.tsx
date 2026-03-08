import { Wrench, Zap, Droplets, PaintRoller, ScanSearch, CheckCircle2, Home, Wind } from 'lucide-react';
import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Plumbing',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1607472586893-edb57cbce4ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
    description: 'Expert plumbers for leaks, installations, and emergency repairs.',
  },
  {
    title: 'Electrical',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80',
    description: 'Certified electricians for wiring, fixtures, and panel upgrades.',
  },
  {
    title: 'Cleaning',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    description: 'Deep cleaning, regular maintenance, and move-in/out cleaning.',
  },
  {
    title: 'AC Repair',
    icon: Wind,
    image: 'https://images.unsplash.com/photo-1631542152332-68c4a01c876b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
    description: 'HVAC professionals to keep your home comfortable year-round.',
  },
  {
    title: 'Painting',
    icon: PaintRoller,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    description: 'Interior and exterior painting by experienced professionals.',
  },
  {
    title: 'Handyman',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    description: 'Versatile experts for furniture assembly, mounting, and general fixes.',
  },
  {
    title: 'Pest Control',
    icon: ScanSearch,
    image: 'https://images.unsplash.com/photo-1510255554160-5a396264ff6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    description: 'Safe and effective pest removal for homes and gardens.',
  },
  {
    title: 'Appliance Repair',
    icon: CheckCircle2,
    image: 'https://images.unsplash.com/photo-1626887532389-722a843aa372?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    description: 'Fix refrigerators, washers, dryers, and other major home appliances.',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-[#020617]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Our Premium Services
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Whatever your home needs, we have a highly-rated professional ready to deliver top-notch results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-8 py-3.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
}
