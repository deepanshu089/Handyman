import { Search, CalendarDays, ThumbsUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: 'Step 1: Choose Service',
      description: 'Select the service you need and describe the job in a few words.',
      icon: Search,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400'
    },
    {
      id: 2,
      title: 'Step 2: Book Time',
      description: 'Pick a date and time that works best for your schedule.',
      icon: CalendarDays,
      color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400'
    },
    {
      id: 3,
      title: 'Step 3: Pro Arrives',
      description: 'A verified professional arrives and gets the job done right.',
      icon: ThumbsUp,
      color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-[#04081c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Getting your home sorted out is simpler than ever with our 3-step process.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 bg-gray-200 dark:bg-gray-800 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex flex-col items-center text-center group">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-gray-200/50 dark:shadow-none border-4 border-white dark:border-[#04081c] transition-transform duration-300 group-hover:scale-110 ${step.color}`}>
                    <Icon size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 px-4 text-lg">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
