export interface FeatureItem {
  id: string;
  iconName: string; // resolved to Lucide icon dynamically
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface TrainerItem {
  id: string;
  photoUrl: string;
  name: string;
  specialty: string;
  instagram?: string;
}

export interface TestimonialItem {
  id: string;
  avatarUrl: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  isPopular: boolean;
  isFeatured: boolean; // Black Card highlight pattern
  badgeText?: string;
  features: string[];
  ctaText: string;
}
