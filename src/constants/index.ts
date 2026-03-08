import { TestimonialType, ProviderType, ServiceType, StepType } from '@/types';
import { Home, Zap, Droplets, Wind, Wrench, PaintRoller, Search, Clock, Shield } from 'lucide-react';

export const testimonials: TestimonialType[] = [
    {
        name: "Alex Thompson",
        role: "Homeowner in Austin",
        content: "I've never experienced anything like HandyFlow. The plumber arrived in 30 minutes, diagnosed the issue instantly, and charged exactly what was quoted on the app. An absolute game changer for home maintenance.",
        rating: 5,
        img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80"
    },
    {
        name: "Samantha Lee",
        role: "Real Estate Agent",
        content: "As someone who flips houses, finding reliable contractors was my biggest bottleneck. HandyFlow gives me access to top-tier vetted professionals on demand. I use it at least twice a week.",
        rating: 5,
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80"
    },
    {
        name: "Marcus Johnson",
        role: "New Dad",
        content: "When our AC broke during the hottest week of the year with a newborn in the house, I panicked. HandyFlow connected me with an HVAC pro who fixed it same-day. Worth every single penny.",
        rating: 5,
        img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80"
    },
    {
        name: "Emily Chen",
        role: "Interior Designer",
        content: "The painters I booked through this platform were meticulous. They protected all the furniture, gave perfect lines, and cleaned up so well you wouldn't know they were here. Flawless execution.",
        rating: 5,
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"
    },
    {
        name: "David Wright",
        role: "Property Manager",
        content: "Handling maintenance requests used to be a nightmare of phone tag. Now I just plug the details into HandyFlow, a pro accepts it, and my tenants are thrilled. Saves me dozens of hours a month.",
        rating: 5,
        img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80"
    }
];

export const providers: ProviderType[] = [
    { name: 'Michael Davis', role: 'Master Plumber', rating: 4.9, reviews: 128, color: "from-blue-500/20", img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', tags: ['Piping', 'Heating'] },
    { name: 'Sarah Jenkins', role: 'Electrician', rating: 5.0, reviews: 84, color: "from-amber-500/20", img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', tags: ['Wiring', 'Panels'] },
    { name: 'Carlos Mendez', role: 'HVAC Tech', rating: 4.8, reviews: 215, color: "from-cyan-500/20", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', tags: ['AC Repair', 'HVAC'] },
];

export const services: ServiceType[] = [
    { id: 1, title: 'Plumbing', desc: 'Leaks, clogs, piping.', icon: Droplets, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { id: 2, title: 'Electrical', desc: 'Wiring, fixtures, panels.', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { id: 3, title: 'Cleaning', desc: 'Deep home resets.', icon: Home, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { id: 4, title: 'HVAC', desc: 'Heating, AC tuning.', icon: Wind, color: 'text-sky-400', bg: 'bg-sky-500/10' },
    { id: 5, title: 'Handyman', desc: 'Furniture assembly.', icon: Wrench, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10' },
    { id: 6, title: 'Painting', desc: 'Interior & Exterior.', icon: PaintRoller, color: 'text-indigo-400', bg: 'bg-indigo-500/10' }
];

export const steps: StepType[] = [
    { num: "01", title: "Search", desc: "Browse 1000+ local experts.", icon: Search },
    { num: "02", title: "Match", desc: "Compare prices instantly.", icon: Clock },
    { num: "03", title: "Solve", desc: "Enjoy your fixed home.", icon: Shield },
];
