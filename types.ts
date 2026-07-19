export interface Service {
  id: string;
  name: string;
  iconName: string; // Used to reference Lucide Icons dynamically
  category: 'it_infrastructure' | 'procurement' | 'office_workspace' | 'electrical_security';
  shortDesc: string;
  longDesc: string;
  features: string[];
  benefits: string[];
  process: string[];
  imageUrl: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  client: string;
  location: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
  challenge: string;
  solution: string;
  stats: { label: string; value: string }[];
  details: { label: string; value: string }[];
  galleryUrls: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  organization: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  message: string;
  timestamp: string;
}
