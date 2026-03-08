import { Star, ShieldCheck } from 'lucide-react';

const providers = [
  {
    name: 'Michael Davis',
    role: 'Master Plumber',
    rating: 4.9,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    tags: ['Leak Repair', 'Installations'],
  },
  {
    name: 'Sarah Jenkins',
    role: 'Electrician',
    rating: 5.0,
    reviews: 84,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    tags: ['Wiring', 'Smart Home'],
  },
  {
    name: 'Carlos Mendez',
    role: 'HVAC Tech',
    rating: 4.8,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    tags: ['AC Repair', 'Heating'],
  },
];

export default function FeaturedProviders() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#020617]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Featured Professionals
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Work with highly rated, background-checked experts in your local area.
            </p>
          </div>
          <button className="mt-6 md:mt-0 text-blue-600 dark:text-blue-400 font-bold hover:underline">
            See all professionals →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {providers.map((provider, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              
              <div className="flex items-center space-x-5 mb-6">
                <div className="relative">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="w-20 h-20 rounded-full object-cover ring-4 ring-white dark:ring-gray-800 shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-1.5 border-2 border-white dark:border-gray-800" title="Verified Professional">
                    <ShieldCheck size={16} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{provider.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">{provider.role}</p>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-6 bg-gray-50 dark:bg-gray-900/50 w-max px-3 py-1.5 rounded-lg">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-gray-900 dark:text-white ml-1">{provider.rating}</span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">({provider.reviews} jobs)</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {provider.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
