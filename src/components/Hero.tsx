import { Search, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background with an overlay to ensure readability */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-gray-900/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Handyman fixing something"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center animate-slow-fade">
        <span className="px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 font-medium text-sm border border-blue-400/30 mb-6 inline-block">
          Trusted by 10,000+ Customers
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6">
          Book Trusted <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Home Services
          </span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200 mb-10">
          From plumbing and electrical to cleaning and repairs, connect with top-rated professionals in your area instantly.
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-4xl glass p-2 rounded-2xl md:rounded-full bg-white/10 shadow-2xl backdrop-blur-xl border border-white/20">
          <form className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="w-full md:w-1/2 flex items-center px-4 py-3 text-white">
              <Search className="h-5 w-5 text-gray-300 flex-shrink-0" />
              <input
                type="text"
                placeholder="What service do you need? (e.g. Plumber)"
                className="w-full bg-transparent border-none focus:ring-0 px-3 text-white placeholder-gray-300 outline-none placeholder:text-sm md:placeholder:text-base"
              />
            </div>
            <div className="w-full md:w-1/3 flex items-center px-4 py-3 text-white">
              <MapPin className="h-5 w-5 text-gray-300 flex-shrink-0" />
              <input
                type="text"
                placeholder="ZIP code or address"
                className="w-full bg-transparent border-none focus:ring-0 px-3 text-white placeholder-gray-300 outline-none placeholder:text-sm md:placeholder:text-base"
              />
            </div>
            <div className="w-full md:w-auto p-2 md:p-1 flex-shrink-0">
              <button
                type="submit"
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl md:rounded-full font-bold transition-all shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-0.5"
              >
                Book Service
              </button>
            </div>
          </form>
        </div>

        {/* Popular searches */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm text-gray-300">
          <span className="font-medium">Popular:</span>
          {['House Cleaning', 'AC Repair', 'Electrician', 'Plumbing', 'Painting'].map((term) => (
            <span key={term} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors border border-white/5">
              {term}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
