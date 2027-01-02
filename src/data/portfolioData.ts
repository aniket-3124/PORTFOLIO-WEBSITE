export interface PortfolioImage {
  src: string;
  alt: string;
  label?: string;
}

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
  images?: PortfolioImage[];
  href?: string;
  section: 'featured-1' | 'featured-2' | 'miscellaneous' | 'environment';
  aspectRatioClass?: string;
  isMockImage: boolean;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 'work-01',
    itemNumber: '01',
    title: 'Modern Two-Story Villa',
    category: 'Exterior Visualization',
    role: '3ds Max, V-Ray & Architectural Modeling',
    year: '2026',
    description:
      'Two-story contemporary residence featuring cantilevered balconies, vertical timber cladding, stone paving, and an integrated covered carport.',
    image: '/renders/home-1.png',
    alt: 'Modern two-story residential villa exterior 3D render with carport and landscaping',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-02',
    itemNumber: '02',
    title: 'Banquet Event Hall',
    category: 'Event Visualization',
    role: '3ds Max & V-Ray Renderer',
    year: '2026',
    description:
      'Four-angle visualization of a grand banquet hall featuring draped ceiling fabric, cascading globe chandeliers, marble flooring, red floral table settings, and a warm timber-slatted stage.',
    image: '/renders/event-1.3.png',
    alt: 'Perspective 3D render of banquet event hall with draped ceiling, pendant lights, marble stage, and dining tables created in 3ds Max and V-Ray',
    images: [
      {
        src: '/renders/event-1.3.png',
        alt: 'Perspective 3D render of banquet event hall with draped ceiling, pendant lights, marble stage, and dining tables',
        label: 'Perspective Overview',
      },
      {
        src: '/renders/event-1.5.png',
        alt: 'Symmetrical central-aisle 3D render of banquet event hall showing the backlit slat stage and chandelier array',
        label: 'Central Aisle View',
      },
      {
        src: '/renders/event-1.6.jpg',
        alt: 'Close-up 3D render of banquet dining table place settings, glassware, silverware, and floral centerpieces',
        label: 'Table Setting Detail',
      },
      {
        src: '/renders/event-1.7.jpg',
        alt: 'Wide corner 3D render of banquet event hall showcasing ceiling drapes, suspended globe lighting, and full seating layout',
        label: 'Wide Corner View',
      },
    ],
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-03',
    itemNumber: '03',
    title: 'Contemporary Lounge Interior',
    category: 'Interior Visualization',
    role: '3ds Max, V-Ray & Material Shading',
    year: '2026',
    description:
      'Warm minimalist living space featuring sheer diffused daylight, a sculpted timber floor lamp, low modular seating, and tactile rug and plaster finishes.',
    image: '/renders/interior-5.3.png',
    alt: 'Contemporary lounge interior 3D render with timber floor lamp, pendant light, and modular seating',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-04',
    itemNumber: '04',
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
    id: 'work-05',
    itemNumber: '05',
    title: '3D Cutaway Floor Plan — Perspective',
    category: 'Floor Plan to 3D',
    role: 'AutoCAD to 3ds Max & Daylight Simulation',
    year: '2026',
    description:
      'Isometric cutaway residential layout illustrating room zoning, furnished bedrooms, staircase circulation, balcony railings, and parked vehicles with directional sun shadows.',
    image: '/renders/building-1.3.png',
    alt: 'Isometric 3D cutaway floor plan render showing furnished rooms, stairs, balcony, and parked cars',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-06',
    itemNumber: '06',
    title: 'Textured Stone Lounge Interior',
    category: 'Interior Visualization',
    role: '3ds Max, V-Ray & Material Shading',
    year: '2026',
    description:
      'Feature lounge combining a stacked-stone accent wall, geometric paneled backdrop, arched shelving alcove, built-in corner seating, coffee table, and ceiling fan.',
    image: '/renders/interior-2.png',
    alt: '3D interior render featuring stacked stone wall, arched display niche, geometric panels, and lounge seating',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-07',
    itemNumber: '07',
    title: 'Executive Reception — Angled View',
    category: 'Commercial Interior',
    role: '3ds Max, V-Ray & Interior Design',
    year: '2026',
    description:
      'Contemporary office reception featuring vertical walnut-slat paneling, recessed backlit shelving, marble flooring, a three-station counter with bar seating, and floor-to-ceiling skyline glazing.',
    image: '/renders/office-interior-1.2.png',
    alt: 'Angled 3D render of modern office reception with walnut slat wall, illuminated shelving, marble floor, and city view',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-08',
    itemNumber: '08',
    title: 'Executive Reception — Front View',
    category: 'Commercial Interior',
    role: '3ds Max, V-Ray & Interior Design',
    year: '2026',
    description:
      'Symmetrical front elevation highlighting the linear cove ceiling lighting, warm walnut cladding, integrated display shelves, workstation counter, and crisp marble tile reflections.',
    image: '/renders/office-interior-1.3.png',
    alt: 'Front elevation 3D render of modern office reception desk with three workstations and bar stools',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-09',
    itemNumber: '09',
    title: 'Modular Event Stage — Perspective',
    category: 'Event Visualization',
    role: '3ds Max & V-Ray Renderer',
    year: '2026',
    description:
      'Modern modular stage deck finished in matte charcoal tiles with angled yellow-framed geometric wings, sculpted backdrop panels, wide entry steps, and integrated planter boxes.',
    image: '/renders/stage-2.1.png',
    alt: 'Perspective 3D render of charcoal and yellow modular event stage with geometric wings and front steps',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-10',
    itemNumber: '10',
    title: 'Modular Event Stage — Top View',
    category: 'Event Visualization',
    role: '3ds Max & V-Ray Renderer',
    year: '2026',
    description:
      'Top-down orthographic stage view detailing the modular tile grid, symmetrical wing placement, rear accent geometry, front staircase alignment, and perimeter landscaping.',
    image: '/renders/stage-2.2.png',
    alt: 'Top-down 3D render of symmetrical modular event stage deck with wing panels and planters',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-11',
    itemNumber: '11',
    title: 'Exhibition Kiosk Booth',
    category: 'Exhibition Design',
    role: '3ds Max & V-Ray Renderer',
    year: '2026',
    description:
      'Compact trade show exhibition booth designed with a cyan-and-white cantilevered fascia, mounted display monitor, front reception counter with greenery, bar stools, and brochure stand.',
    image: '/renders/stage-3.1.png',
    alt: '3D render of compact cyan and white exhibition kiosk booth with monitor, counter, bar stools, and brochure rack',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-12',
    itemNumber: '12',
    title: 'Rooftop Swimming Pool Study',
    category: 'Exterior Visualization',
    role: '3ds Max, V-Ray & Architectural Modeling',
    year: '2026',
    description:
      'Minimalist L-shaped rooftop pool deck featuring glass balustrades, a stainless-steel louvered pergola canopy, slatted vertical privacy fencing, and sunlight water caustics.',
    image: '/renders/swimming-pool-2.png',
    alt: '3D exterior render of L-shaped rooftop swimming pool with steel pergola, glass railing, and slatted fence',
    section: 'featured-1',
    aspectRatioClass: 'aspect-[16/9]',
    isMockImage: false,
  },
  {
    id: 'work-13',
    itemNumber: '13',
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
