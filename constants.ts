
import { Project, Skill, Testimonial, TimelineEvent } from './types';

export const skillsData: Skill[] = [
  { name: 'Fashion Illustration', level: 95, category: 'Design', example: 'Hand-drawn and digital sketches for collections.' },
  { name: 'Pattern Making', level: 90, category: 'Design', example: 'Creating precise patterns for various garments.' },
  { name: 'Draping', level: 85, category: 'Design', example: 'Sculpting fabric on a dress form to create designs.' },
  { name: 'Adobe Illustrator', level: 90, category: 'Technical', example: 'Technical flats and vector-based illustrations.' },
  { name: 'Adobe Photoshop', level: 80, category: 'Technical', example: 'Mood boards, textile prints, and photo editing.' },
  { name: 'CLO 3D', level: 75, category: 'Technical', example: 'Virtual prototyping and 3D garment simulation.' },
  { name: 'Trend Forecasting', level: 88, category: 'Soft', example: 'Analyzing market trends to predict future styles.' },
  { name: 'Client Communication', level: 95, category: 'Soft', example: 'Collaborating with clients to realize their vision.' },
  { name: 'Project Management', level: 92, category: 'Soft', example: 'Leading design projects from concept to production.' },
];

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Kyoto Bloom Collection',
    category: 'Womenswear',
    year: 2023,
    client: 'Texuva Signature',
    tools: ['Silk', 'Hand-Embroidery', 'Adobe Illustrator'],
    description: 'A spring/summer collection inspired by the ephemeral beauty of cherry blossoms in Kyoto. Fuses traditional Japanese motifs with contemporary silhouettes.',
    images: ['https://picsum.photos/seed/project1a/800/600', 'https://picsum.photos/seed/project1b/800/600', 'https://picsum.photos/seed/project1c/800/600', 'https://picsum.photos/seed/project1d/800/600'],
    process: ['Initial sketches and mood boarding.', 'Fabric sourcing and swatch testing.', 'Pattern making and first muslin sample.', 'Final garment construction and photoshoot.'],
  },
  {
    id: 2,
    title: 'Nomad Utility Jacket',
    category: 'Menswear',
    year: 2023,
    client: 'Urban Wanderers',
    tools: ['Canvas', 'CLO 3D', 'Technical Drawing'],
    description: 'A functional and stylish utility jacket designed for the modern urban explorer. Features multiple pockets, durable fabric, and an ergonomic fit.',
    images: ['https://picsum.photos/seed/project2a/800/600', 'https://picsum.photos/seed/project2b/800/600', 'https://picsum.photos/seed/project2c/800/600'],
    process: ['Market research and functional design.', '3D modeling in CLO for fit analysis.', 'Technical spec sheet creation.', 'Factory sample review and adjustments.'],
  },
  {
    id: 3,
    title: 'The Artisan Clutch',
    category: 'Accessories',
    year: 2022,
    client: 'Boutique Collab',
    tools: ['Leather', 'Beadwork', 'Handcrafting'],
    description: 'A limited edition clutch bag featuring intricate beadwork by local artisans. A statement piece that celebrates traditional craftsmanship.',
    images: ['https://picsum.photos/seed/project3a/800/600', 'https://picsum.photos/seed/project3b/800/600'],
    process: ['Collaboration with artisan community.', 'Design prototyping.', 'Material selection.', 'Final production and quality check.'],
  },
  {
    id: 4,
    title: 'Ephemeral Silhouettes',
    category: 'Conceptual',
    year: 2021,
    client: 'Art Installation',
    tools: ['Organza', 'Light Projection', 'Draping'],
    description: 'A conceptual fashion project for an art gallery, exploring the interplay of light, shadow, and transparent fabrics to create ever-changing forms.',
    images: ['https://picsum.photos/seed/project4a/800/600', 'https://picsum.photos/seed/project4b/800/600', 'https://picsum.photos/seed/project4c/800/600'],
    process: ['Conceptual development.', 'Material experimentation.', 'Live draping and form creation.', 'Installation and lighting design.'],
  },
  {
    id: 5,
    title: 'Heritage Weave Gown',
    category: 'Womenswear',
    year: 2022,
    client: 'Bridal Couture',
    tools: ['Brocade', 'Zari Work', 'Pattern Making'],
    description: 'A bespoke bridal gown incorporating traditional Indian brocade weaves into a modern, elegant silhouette for a destination wedding.',
    images: ['https://picsum.photos/seed/project5a/800/600', 'https://picsum.photos/seed/project5b/800/600', 'https://picsum.photos/seed/project5c/800/600'],
    process: ['Client consultation and design.', 'Sourcing rare handwoven fabrics.', 'Custom pattern drafting and fitting.', 'Intricate hand-finishing and embellishment.'],
  },
    {
    id: 6,
    title: 'Urban Linen Suit',
    category: 'Menswear',
    year: 2024,
    client: 'Texuva Ready-to-Wear',
    tools: ['Linen Blend', 'Tailoring', 'Adobe Illustrator'],
    description: 'A relaxed, deconstructed suit for the modern professional. Crafted from a breathable linen blend, it offers comfort without sacrificing style.',
    images: ['https://picsum.photos/seed/project6a/800/600', 'https://picsum.photos/seed/project6b/800/600'],
    process: ['Trend analysis for modern tailoring.', 'Fabric selection for drape and comfort.', 'Prototyping and fit refinement.', 'Final production line setup.'],
  },
];

export const testimonialsData: Testimonial[] = [
  {
    name: 'Ananya Sharma',
    role: 'Founder',
    company: 'Aura Events',
    quote: 'Nikhil has an incredible eye for detail and a deep understanding of fabric and form. The collection he designed for our flagship event was simply breathtaking.',
    avatar: 'https://picsum.photos/seed/avatar1/100/100',
  },
  {
    name: 'Rohan Mehta',
    role: 'Creative Director',
    company: 'Urban Wanderers',
    quote: 'Working with Nikhil was a seamless experience. His professionalism and creative vision brought our concept for the Nomad jacket to life better than we could have imagined.',
    avatar: 'https://picsum.photos/seed/avatar2/100/100',
  },
  {
    name: 'Priya Desai',
    role: 'Bride',
    company: 'Private Client',
    quote: 'My wedding gown was a dream come true. Nikhil listened to every detail and created a piece that was uniquely me, blending tradition with modern elegance perfectly.',
    avatar: 'https://picsum.photos/seed/avatar3/100/100',
  },
];

export const timelineData: TimelineEvent[] = [
    { year: '2015', title: 'NIFT Graduation', description: 'Graduated with a Bachelors in Fashion Design from the National Institute of Fashion Technology.' },
    { year: '2017', title: 'Junior Designer', description: 'Joined a leading Indian couture house, honing skills in embroidery and bespoke tailoring.' },
    { year: '2020', title: 'Founded Texuva', description: 'Launched my own brand, Texuva, with a focus on sustainable materials and modern craft.' },
    { year: '2023', title: 'Vogue Feature', description: 'Texuva was featured in Vogue India as a rising brand to watch, highlighting our unique design philosophy.' },
];
