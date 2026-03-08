import { LucideIcon } from 'lucide-react';

export interface TestimonialType {
    name: string;
    role: string;
    content: string;
    rating: number;
    img: string;
}

export interface ProviderType {
    name: string;
    role: string;
    rating: number;
    reviews: number;
    color: string;
    img: string;
    tags: string[];
}

export interface ServiceType {
    id: number;
    title: string;
    desc: string;
    icon: LucideIcon;
    color: string;
    bg: string;
}

export interface StepType {
    num: string;
    title: string;
    desc: string;
    icon: LucideIcon;
}
