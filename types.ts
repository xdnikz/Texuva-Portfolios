
export interface Skill {
  name: string;
  level: number;
  category: 'Design' | 'Technical' | 'Soft';
  example: string;
}

export interface Project {
  id: number;
  title: string;
  category: 'Womenswear' | 'Menswear' | 'Accessories' | 'Conceptual';
  year: number;
  client: string;
  tools: string[];
  description: string;
  images: string[];
  process: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
