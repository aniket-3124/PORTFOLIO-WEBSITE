export interface PortfolioItem {
  id: string;
  itemNumber: string;
  title: string;
  category: string;
  role: string;
  year: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  section: 'featured-1' | 'featured-2' | 'miscellaneous' | 'environment';
  aspectRatioClass?: string;
  isMockImage: boolean;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 'work-01',
    itemNumber: '01',
    title: 'Contemporary Lounge Interior',
    category: 'Interior Visualization',
    role: '3ds Max, Corona & Material Shading',
    year: '2026',
    description:
      'Warm minimalist living space featuring sheer diffused daylight, a sculpted timber floor lamp, low modular seating, and tactile rug and plaster finishes.',
    image: '/renders/interior-5.png',
    alt: 'Contemporary lounge interior 3D render with sheer curtains and timber floor lamp',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/10]',
    isMockImage: false,
  },
  {
    id: 'work-02',
    itemNumber: '02',
    title: 'Modern Two-Story Villa',
    category: 'Exterior Visualization',
    role: '3ds Max, V-Ray & Architectural Modeling',
    year: '2026',
    description:
      'Two-story contemporary residence featuring cantilevered balconies, vertical timber cladding, stone paving, and an integrated covered carport.',
    image: '/renders/home-1.png',
    alt: 'Modern two-story residential villa exterior 3D render with carport and landscaping',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/10]',
    isMockImage: false,
  },
  {
    id: 'work-03',
    itemNumber: '03',
    title: '3D Cutaway Floor Plan Study',
    category: 'Floor Plan to 3D',
    role: 'AutoCAD to 3ds Max & Daylight Simulation',
    year: '2025',
    description:
      'Top-down 3D architectural cutaway translating 2D apartment layouts into spatial volume with directional sunlight and shadow studies.',
    image: '/renders/building-1.1.png',
    alt: 'Top-down 3D cutaway architectural floor plan render with natural sunlight shadows',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-04',
    itemNumber: '04',
    title: 'Misty Lakeside Forest & Cabin',
    category: 'Environment Visualization',
    role: '3D Environment, Foliage Scattering & Atmospheric Fog',
    year: '2026',
    description:
      'Full-environment 3D world building combining dense conifer foliage, volumetric mist, a weathered timber cabin, wildflowers, and calm shoreline water reflections.',
    image: '/renders/forest-2.png',
    alt: 'Lakeside forest environment 3D visualization with misty pine trees, weathered wooden cabin, wildflowers, and reflective water',
    section: 'environment',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
];
