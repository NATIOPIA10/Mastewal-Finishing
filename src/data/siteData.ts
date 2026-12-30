export const MEDIA = {
  heroLiving: '/src/assets/images/hero_finished_living_1798612507881.jpg',
  gypsumCeiling: '/src/assets/images/service_gypsum_ceiling_1798620983709.jpg',
  paintingWalls: '/src/assets/images/service_painting_walls_1798620984273.jpg',
  tilingFlooring: '/src/assets/images/service_tiling_flooring_1798620984744.jpg',
  doorsWindows: '/src/assets/images/service_doors_windows_1798620984920.jpg',
  kitchenCabinets: '/src/assets/images/service_kitchen_cabinets_1798612507345.jpg',
  bathroomFinish: '/src/assets/images/service_bathroom_finish_1798612507952.jpg',
  progressShell: '/src/assets/images/progress_shell_stage_1798612510014.jpg',
  progressGypsum: '/src/assets/images/progress_gypsum_stage_1798612508596.jpg',
  villaInterior: '/src/assets/images/progress_villa_exterior_interior_1798612508320.jpg',
  heroMobileLiving: '/src/assets/images/hero_mobile_living_1798623744505.jpg',
  heroMobileKitchen: '/src/assets/images/hero_mobile_kitchen_1798623744969.jpg',
  heroMobileBathroom: '/src/assets/images/hero_mobile_bathroom_1798623745572.jpg',
  heroMobileVilla: '/src/assets/images/hero_mobile_villa_1798623745871.jpg',
} as const;

export interface ServiceShowcaseItem {
  id: string;
  serviceId: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const SERVICE_SHOWCASE: ServiceShowcaseItem[] = [
  {
    id: 'showcase-gypsum',
    serviceId: 'gypsum',
    title: 'Gypsum & Ceiling Work',
    subtitle: 'Coffered ceilings · Concealed LED coves',
    image: MEDIA.gypsumCeiling,
    alt: 'Newly completed white coffered gypsum false ceiling with warm recessed LED cove lighting in an Addis Ababa apartment',
  },
  {
    id: 'showcase-painting',
    serviceId: 'painting',
    title: 'Painting & Wall Finishes',
    subtitle: 'Smooth skim coating · Washable matte emulsion',
    image: MEDIA.paintingWalls,
    alt: 'Freshly painted matte warm-ivory and greige interior walls illuminated by afternoon sunlight showing crisp ceiling lines',
  },
  {
    id: 'showcase-tiling',
    serviceId: 'tiling',
    title: 'Tiling & Flooring',
    subtitle: 'Limestone porcelain · Engineered oak planks',
    image: MEDIA.tilingFlooring,
    alt: 'Flush precision transition between large-format limestone porcelain tiles and natural engineered oak plank flooring',
  },
  {
    id: 'showcase-doors',
    serviceId: 'doors-windows',
    title: 'Doors & Windows',
    subtitle: 'Solid walnut doors · Aluminum sliding glazing',
    image: MEDIA.doorsWindows,
    alt: 'Solid-core dark walnut interior door with bronze handle beside black powder-coated aluminum sliding glass windows',
  },
  {
    id: 'showcase-kitchen',
    serviceId: 'kitchen',
    title: 'Custom Kitchen Cabinets',
    subtitle: 'Moisture-resistant units · Granite countertops',
    image: MEDIA.kitchenCabinets,
    alt: 'Custom taupe and natural oak kitchen cabinets with dark honed granite countertop and recessed spotlights',
  },
  {
    id: 'showcase-bathrooms',
    serviceId: 'bathrooms',
    title: 'Waterproofed Bathrooms',
    subtitle: 'Flood-tested wet areas · Frameless glass showers',
    image: MEDIA.bathroomFinish,
    alt: 'Modern stone-look porcelain bathroom with frameless walk-in glass shower and floating walnut vanity',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  scopeDetails: string;
  typicalDuration: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'gypsum',
    index: '01',
    title: 'Gypsum & Ceiling Work',
    summary:
      'Coffered false ceilings, concealed LED coves, bulkheads, cornice detailing, and curtain pelmets built on galvanized framing.',
    scopeDetails: 'Moisture-resistant boards in kitchens and baths',
    typicalDuration: '1–2 weeks',
  },
  {
    id: 'painting',
    index: '02',
    title: 'Painting & Wall Finishes',
    summary:
      'Full plaster leveling, multi-layer skim coating, primer sealing, and washable matte or satin interior emulsion finishes.',
    scopeDetails: 'Zero roller marks and sharp ceiling lines',
    typicalDuration: '1–2 weeks',
  },
  {
    id: 'tiling',
    index: '03',
    title: 'Tiling',
    summary:
      'Laser-leveled porcelain, ceramic, and natural stone installation across floors, wet walls, balconies, and kitchen backsplashes.',
    scopeDetails: 'Proper slope drainage and cementitious waterproofing',
    typicalDuration: '1–3 weeks',
  },
  {
    id: 'flooring',
    index: '04',
    title: 'Flooring',
    summary:
      'Engineered oak planks, heavy-duty laminated flooring, and large-format marble-look porcelain with matching skirting boards.',
    scopeDetails: 'Acoustic underlayment and flush door thresholds',
    typicalDuration: '1–2 weeks',
  },
  {
    id: 'doors-windows',
    index: '05',
    title: 'Doors & Windows',
    summary:
      'Solid-core hardwood interior doors, steel security entrance doors, and powder-coated aluminum or uPVC sliding windows.',
    scopeDetails: 'Precision framing, weather sealing, and hardware fitting',
    typicalDuration: '1–3 weeks',
  },
  {
    id: 'kitchen',
    index: '06',
    title: 'Kitchen Cabinets',
    summary:
      'Custom-measured cabinetry in marine plywood or moisture-resistant MDF with soft-close hinges and granite or quartz countertops.',
    scopeDetails: 'Shop drawings approved remotely before fabrication',
    typicalDuration: '2–4 weeks',
  },
  {
    id: 'bathrooms',
    index: '07',
    title: 'Bathrooms',
    summary:
      'Complete sanitaryware fit-out including concealed cisterns, walk-in tempered glass partitions, floating vanities, and fixtures.',
    scopeDetails: 'Full leak testing prior to closing ceiling panels',
    typicalDuration: '2–3 weeks',
  },
  {
    id: 'electrical-plumbing',
    index: '08',
    title: 'Electrical & Plumbing Finishes',
    summary:
      'Chasing correction, breaker panel labeling, switch and socket plates, recessed spotlights, water heaters, and pressure-tested PPR lines.',
    scopeDetails: 'Safety-checked load balancing for home appliances',
    typicalDuration: '1–2 weeks',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  remoteNote: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Site Visit',
    description:
      'Share your property location, area in m², and any existing photos. Our site engineer inspects the unfinished shell in person.',
    remoteNote: 'Diaspora clients can send a key holder contact or floor plan PDF.',
  },
  {
    number: '02',
    title: 'Itemized Scope & Fixed Quote',
    description:
      'You receive a clear bill of quantities covering labor, material grades, and a week-by-week schedule before work starts.',
    remoteNote: 'Quotes broken down in ETB with optional USD reference.',
  },
  {
    number: '03',
    title: 'Material Selection',
    description:
      'Pick tile sizes, paint swatches, cabinet laminates, doors, and sanitary fixtures from verified Addis Ababa showrooms.',
    remoteNote: 'Live WhatsApp video walkthroughs at the supplier showroom.',
  },
  {
    number: '04',
    title: 'Sequenced Execution',
    description:
      'One dedicated supervisor coordinates electricians, plumbers, plasterers, tilers, and carpenters so finishes never clash.',
    remoteNote: 'No chasing separate daily laborers across time zones.',
  },
  {
    number: '05',
    title: 'Weekly Progress Photos',
    description:
      'Every Friday we send timestamped photos and short walkthrough videos from identical camera angles showing real site progress.',
    remoteNote: 'Milestone payments release only after your visual sign-off.',
  },
  {
    number: '06',
    title: 'Snag Check & Handover',
    description:
      'We inspect every joint, hinge, outlet, and drain, perform a full post-construction clean, and hand over a move-in ready home.',
    remoteNote: '12-month workmanship guarantee on all installed trades.',
  },
];

export type ProgressStageKey = 'before' | 'rough-in' | 'finishing' | 'handover';

export interface ProgressPhoto {
  stage: ProgressStageKey;
  stageLabel: string;
  weekLabel: string;
  date: string;
  room: string;
  image: string;
  alt: string;
  engineerNote: string;
  tradesActive: string;
}

export interface ProjectCase {
  id: string;
  name: string;
  homeType: string;
  location: string;
  areaSqm: number;
  durationWeeks: number;
  clientOrigin: string;
  completionPercent: number;
  summary: string;
  photos: ProgressPhoto[];
}

export const PROJECTS: ProjectCase[] = [
  {
    id: 'bole-bulbula-condo',
    name: 'Bole Bulbula 3-Bed Condominium',
    homeType: 'Condominium',
    location: 'Bole Bulbula, Addis Ababa',
    areaSqm: 112,
    durationWeeks: 10,
    clientOrigin: 'Client managed from Silver Spring, MD',
    completionPercent: 100,
    summary:
      'Full shell-to-key transformation including gypsum cove ceilings, 60×120 porcelain tiles, custom kitchen cabinetry, and complete bathroom upgrades.',
    photos: [
      {
        stage: 'before',
        stageLabel: 'Before Finishing',
        weekLabel: 'Week 01',
        date: '14 Oct 2026',
        room: 'Main Living Area',
        image: MEDIA.progressShell,
        alt: 'Bare concrete block walls and exposed conduit chases inside an unfinished condominium in Bole Bulbula',
        engineerNote:
          'Initial handover inspection logged. Chases cut for revised lighting circuits and AC drain line routing prior to rough plastering.',
        tradesActive: 'Site survey · Electrical layout',
      },
      {
        stage: 'rough-in',
        stageLabel: 'Gypsum & Prep',
        weekLabel: 'Week 05',
        date: '12 Nov 2026',
        room: 'Living & Dining Ceiling',
        image: MEDIA.progressGypsum,
        alt: 'Installed white gypsum false ceiling with recessed downlight cutouts and stacked porcelain tile boxes',
        engineerNote:
          'Moisture-resistant gypsum ceiling framed and skim-coated. First two coats of interior putty complete; 60×120 porcelain tiles delivered on site.',
        tradesActive: 'Gypsum team · Painting prep',
      },
      {
        stage: 'finishing',
        stageLabel: 'Kitchen & Wet Areas',
        weekLabel: 'Week 08',
        date: '03 Dec 2026',
        room: 'Kitchen & Pantry',
        image: MEDIA.kitchenCabinets,
        alt: 'Finished modern taupe and oak kitchen cabinets with dark honed granite countertop',
        engineerNote:
          'Marine-ply lower units and matte taupe upper cabinets anchored. Honed dark granite slab fitted with undermount stainless sink and black mixer.',
        tradesActive: 'Carpentry · Plumbing fixtures',
      },
      {
        stage: 'handover',
        stageLabel: 'Move-In Ready',
        weekLabel: 'Week 10',
        date: '18 Dec 2026',
        room: 'Living Room & Balcony',
        image: MEDIA.heroLiving,
        alt: 'Completed living room with warm coffered gypsum ceiling lighting, limestone porcelain floor, and walnut shelving',
        engineerNote:
          'Final deep clean, LED warm-white strip test, and window seal check completed. Keys delivered to client family representative.',
        tradesActive: 'Final inspection · Deep clean',
      },
    ],
  },
  {
    id: 'ayat-villa',
    name: 'Ayat Zone 5 G+2 Family Villa',
    homeType: 'Villa / House',
    location: 'Ayat, Addis Ababa',
    areaSqm: 265,
    durationWeeks: 16,
    clientOrigin: 'Client managed from London, UK',
    completionPercent: 100,
    summary:
      'Engineered oak flooring, solid hardwood interior doors, sculptural gypsum ceilings, and three full hotel-grade bathrooms across two levels.',
    photos: [
      {
        stage: 'before',
        stageLabel: 'Before Finishing',
        weekLabel: 'Week 01',
        date: '02 Aug 2026',
        room: 'Ground Floor Hall',
        image: MEDIA.progressShell,
        alt: 'Unfinished concrete and HCB block structure prior to villa finishing works',
        engineerNote:
          'Verified plumb on structural columns and marked datum line for consistent ceiling heights across living and dining zones.',
        tradesActive: 'Laser leveling · First fix plumbing',
      },
      {
        stage: 'rough-in',
        stageLabel: 'Ceiling & Walls',
        weekLabel: 'Week 07',
        date: '19 Sep 2026',
        room: 'Dining & Lounge',
        image: MEDIA.progressGypsum,
        alt: 'Mid-finishing gypsum ceiling installation with smooth white primed walls',
        engineerNote:
          'Drop ceilings locked with recessed linear light channels. Acoustic underlayment scheduled ahead of engineered oak plank installation.',
        tradesActive: 'Gypsum framing · Electrical wiring',
      },
      {
        stage: 'finishing',
        stageLabel: 'Master Bathroom',
        weekLabel: 'Week 12',
        date: '24 Oct 2026',
        room: 'Master En-Suite',
        image: MEDIA.bathroomFinish,
        alt: 'Modern stone-tiled bathroom with frameless walk-in glass shower and floating walnut vanity',
        engineerNote:
          '48-hour flood test passed prior to tiling. Frameless 10mm tempered glass installed with matte black concealed shower mixer and floating vanity.',
        tradesActive: 'Sanitaryware · Glass fitting',
      },
      {
        stage: 'handover',
        stageLabel: 'Move-In Ready',
        weekLabel: 'Week 16',
        date: '22 Nov 2026',
        room: 'Dining & Main Corridor',
        image: MEDIA.villaInterior,
        alt: 'Finished villa dining room and hallway with warm engineered wood floor and solid hardwood doors',
        engineerNote:
          'Solid-core hardwood doors hung with bronze levers. Final ivory emulsion touch-up complete and approved via live video walkthrough.',
        tradesActive: 'Snag clearance · Key handover',
      },
    ],
  },
  {
    id: 'kazanchis-apartment',
    name: 'Kazanchis 2-Bed Apartment',
    homeType: 'Apartment',
    location: 'Kazanchis, Addis Ababa',
    areaSqm: 94,
    durationWeeks: 8,
    clientOrigin: 'Homeowner in Addis Ababa',
    completionPercent: 75,
    summary:
      'Active finishing site featuring seamless matte plaster walls, walk-in glass bathroom, aluminum balcony glazing, and custom walnut joinery.',
    photos: [
      {
        stage: 'before',
        stageLabel: 'Before Finishing',
        weekLabel: 'Week 01',
        date: '05 Nov 2026',
        room: 'Open-Plan Shell',
        image: MEDIA.progressShell,
        alt: 'Raw concrete apartment shell with electrical chases in Kazanchis',
        engineerNote:
          'Floor screed checked for moisture before starting tiling. Existing sanitary riser pressure-tested and verified.',
        tradesActive: 'Inspection · Demolition prep',
      },
      {
        stage: 'rough-in',
        stageLabel: 'Gypsum & Prep',
        weekLabel: 'Week 04',
        date: '26 Nov 2026',
        room: 'Living & Bedroom',
        image: MEDIA.progressGypsum,
        alt: 'Freshly skimmed white walls and gypsum ceiling cutouts during Week 4 progress',
        engineerNote:
          'All downlight cutouts aligned symmetrically to window mullions. Tile adhesive and grout delivered for bathroom and kitchen zones.',
        tradesActive: 'Gypsum · Wall sanding',
      },
      {
        stage: 'finishing',
        stageLabel: 'Guest Bathroom',
        weekLabel: 'Week 06',
        date: '14 Dec 2026',
        room: 'Main Bathroom',
        image: MEDIA.bathroomFinish,
        alt: 'Completed stone-look porcelain bathroom with backlit mirror and floating vanity',
        engineerNote:
          'Bathroom glazing and mirror LED driver connected. Remaining scope: living room shelving installation and final paint coat.',
        tradesActive: 'Sanitaryware · Final lighting',
      },
    ],
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  roleLocation: string;
  projectRef: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Finishing a condominium from Maryland used to mean chasing three relatives for updates. Every Friday I received clear photos from the same angles, approved materials on video, and landed in Addis to a spotless, ready home.',
    author: 'Dawit Bekele',
    roleLocation: 'Software Engineer · Silver Spring, MD',
    projectRef: 'Bole Bulbula 112 m² Condominium',
  },
  {
    quote:
      'Their itemized quote prevented surprises. The gypsum lines, kitchen granite joints, and bathroom drainage slope were all inspected carefully before final payment—rare consistency in residential finishing.',
    author: 'Tigist Alemu',
    roleLocation: 'Pharmacist · Addis Ababa',
    projectRef: 'Kazanchis 94 m² Apartment',
  },
  {
    quote:
      'I work as a structural consultant in London, so I look closely at chases, waterproofing, and door alignment. Mastewal’s supervisor sent test footage before tiling our bathrooms and delivered on schedule.',
    author: 'Yohannes Girma',
    roleLocation: 'Structural Consultant · London, UK',
    projectRef: 'Ayat Zone 5 G+2 Villa',
  },
];

export const HOME_TYPES = [
  'Condominium',
  'Apartment',
  'Villa / House',
  'Townhouse',
  'Commercial / Office',
] as const;

export const ETHIOPIA_LOCATIONS = [
  'Bole Bulbula, Addis Ababa',
  'Ayat, Addis Ababa',
  'Summit, Addis Ababa',
  'CMC, Addis Ababa',
  'Jemo, Addis Ababa',
  'Yeka Abado, Addis Ababa',
  'Kazanchis, Addis Ababa',
  'Lebu, Addis Ababa',
  'Sarbet, Addis Ababa',
  'Megenagna, Addis Ababa',
  'Hawassa',
  'Adama',
  'Bahir Dar',
] as const;
