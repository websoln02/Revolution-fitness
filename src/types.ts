export interface Program {
  id: string;
  name: string;
  description: string;
  iconName: string; // Will map to Lucide icons dynamically
  benefits: string[];
  intensity: "High" | "Moderate" | "All Levels" | "Pro";
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TransformationItem {
  id: string;
  name: string;
  age: number;
  highlight: string;
  achievement: string;
  beforeImg: string;
  afterImg: string;
  duration: string;
  category: "Weight Loss" | "Muscle Gain" | "General Fitness";
  story: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  tagline: string;
  features: string[];
  isPopular?: boolean;
  accentColor?: "red" | "blue" | "gray";
  savings?: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  certifications: string[];
  experience: string;
  imgUrl: string;
  quote: string;
}

export interface ScheduleEvent {
  id: string;
  time: string;
  activity: string;
  trainer: string;
  intensity: "High" | "Medium" | "Low";
  duration: string;
}

export interface ScheduleDay {
  day: string;
  events: ScheduleEvent[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  achievement: string;
  avatarSeed: string; // picsum seed
}

export interface GalleryItem {
  id: string;
  category: "Equipments" | "Gym Floor" | "Cardio" | "Strength" | "Clients";
  title: string;
  imgUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  imgUrl: string;
  summary: string;
  content: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
