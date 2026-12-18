export const BUSINESS = {
  name: 'Reel Steel',
  fullName: 'Reel Steel Welding and Fabrication',
  shortTagline: 'Welding & Fabrication',
  city: 'Smithfield, NC',
  region: 'Johnston County & Eastern NC',
  phoneDisplay: '(919) 879-0029',
  phoneHref: 'tel:+19198790029',
  smsHref: 'sms:+19198790029',
  hours: [
    { label: 'Mon – Fri', value: '7:00 AM – 6:00 PM' },
    { label: 'Saturday', value: '8:00 AM – 2:00 PM' },
    { label: 'Emergency Mobile', value: 'By Call / Text' },
  ],
  serviceAreas: [
    'Smithfield',
    'Selma',
    'Clayton',
    'Four Oaks',
    'Benson',
    'Princeton',
    'Kenly',
    'Garner',
    'Raleigh',
    'Goldsboro',
  ],
}

export const PORTFOLIO_CATEGORIES = [
  'All Projects',
  'Driveway Gates',
  'Handrails',
  'Staircases',
  'Farm & Equipment',
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'estate-driveway-gate',
    title: 'Estate Double Ornamental Gate',
    category: 'Driveway Gates',
    location: 'Smithfield, NC',
    material: 'Forged 14-Ga Tube Steel & Solid Bar',
    finish: 'Matte Black Architectural Powder Coat',
    dimensions: '16 ft × 6 ft Double Swing',
    weldSpec: 'MIG Structural & TIG Finish Seams',
    image: '/images/driveway-gate.jpg',
    summary:
      'Custom arched wrought iron estate gate engineered for brick masonry pillars with heavy-duty barrel hinges and opener-ready center gussets.',
    highlights: [
      'Custom scrollwork layout matched to existing estate fencing',
      'Hot-dip zinc primer coat under UV-resistant matte black powder coat',
      'Integrated receiver plate for automatic dual-arm gate operator',
    ],
  },
  {
    id: 'exterior-entry-handrails',
    title: 'Commercial Brick Entry Handrails',
    category: 'Handrails',
    location: 'Clayton, NC',
    material: '1.5" Schedule 40 Steel & Forged Cap',
    finish: 'Satin Obsidian Exterior Powder Coat',
    dimensions: '38 Linear ft, Dual Run',
    weldSpec: 'AWS D1.1 Compliant Continuous Fillet Welds',
    image: '/images/custom-handrails.jpg',
    summary:
      'ADA-conscious continuous steel handrails and vertical picket balustrades core-drilled and epoxy-anchored cleanly into natural stone steps.',
    highlights: [
      'Smooth ground welds across every mitered return and bend',
      'Exact 36" code-compliant grip height with continuous graspable rail',
      'Core-drilled base flanges sealed against water intrusion',
    ],
  },
  {
    id: 'floating-steel-staircase',
    title: 'Architectural Floating Steel Staircase',
    category: 'Staircases',
    location: 'Raleigh, NC',
    material: '1/2" Plate Steel Stringers & Flat-Bar Rail',
    finish: 'Hand-Rubbed Matte Charcoal Enamel',
    dimensions: '14-Step Interior Rise, 42" Width',
    weldSpec: 'Full-Penetration Stringer Seam Welds',
    image: '/images/steel-staircase.jpg',
    summary:
      'Statement commercial lobby staircase fabricated from laser-cut plate steel stringers, concealed tread brackets, and tensioned horizontal steel guardrails.',
    highlights: [
      'Custom field-verified laser measurements prior to shop fabrication',
      'Vibration-damped concealed mounting plates for solid white oak treads',
      'Delivered as crane-ready sub-assemblies for single-day installation',
    ],
  },
  {
    id: 'excavator-bucket-repair',
    title: 'Heavy Excavator Bucket & Hitch Rebuild',
    category: 'Farm & Equipment',
    location: 'Four Oaks, NC',
    material: 'AR400 Wear Plate & High-Tensile Steel',
    finish: 'Industrial Weld Prime & Equipment Enamel',
    dimensions: '48" Heavy-Duty Grading Bucket',
    weldSpec: 'Multi-Pass 7018 Stick Structural Repair',
    image: '/images/farm-repair.jpg',
    summary:
      'On-site field crack gouging, weld buildup, and AR400 wear-edge replacement performed directly at the farm yard to minimize harvest downtime.',
    highlights: [
      'Carbon-arc gouged stressed fissures prior to root pass',
      'Custom-cut AR400 cutting edge and gusset reinforcement plates',
      'Completed same-day on site via fully self-contained mobile welding rig',
    ],
  },
  {
    id: 'commercial-mezzanine-guardrail',
    title: 'Industrial Mezzanine & Safety Stair System',
    category: 'Staircases',
    location: 'Selma, NC',
    material: 'HSS Structural Tube & Diamond Plate',
    finish: 'Two-Part Charcoal Industrial Coating',
    dimensions: '64 Linear ft Guardrail + Landing',
    weldSpec: 'AWS D1.1 Commercial Structural Standard',
    image: '/images/commercial-railing.jpg',
    summary:
      'Heavy-duty warehouse mezzanine guardrail, kick-plate barrier, and diamond-plate stair landing built to OSHA load requirements for commercial crews.',
    highlights: [
      '200 lb concentrated top-rail load tested per commercial standards',
      'Non-slip diamond plate landing with toe boards along full perimeter',
      'Installed after-hours to avoid disrupting warehouse shift operations',
    ],
  },
  {
    id: 'mobile-site-welding-unit',
    title: 'Mobile Structural Field Fabrication',
    category: 'Farm & Equipment',
    location: 'Benson, NC',
    material: 'Structural Wide-Flange & Plate Steel',
    finish: 'Field Zinc-Rich Structural Primer',
    dimensions: 'On-Site Mobile Dispatch (50 mi Radius)',
    weldSpec: 'SMAW / FCAW Portable Engine-Driven Rig',
    image: '/images/welder-sparks.jpg',
    summary:
      'Rapid jobsite mobilization for structural beam tie-ins, trailer frame reinforcement, loading dock repairs, and agricultural implement welding.',
    highlights: [
      'Self-powered diesel welding rig — zero jobsite power required',
      'Oxy-fuel cutting, plasma cutting, and heavy stick/flux-core capability',
      'Direct coordination with site supers and commercial project managers',
    ],
  },
]

export const CORE_SERVICES = [
  {
    id: 'gates',
    number: '01',
    title: 'Custom Driveway Gates',
    subtitle: 'Ornamental iron & automated estate entries',
    description:
      'Hand-built swing and sliding driveway gates tailored to brick, stone, or steel columns. Engineered for smooth geometry, corrosion protection, and operator compatibility.',
    specs: ['Single & Double Swing', 'Sliding Cantilever Tracks', 'Powder-Coated Finish'],
    image: '/images/driveway-gate.jpg',
  },
  {
    id: 'handrails',
    number: '02',
    title: 'Architectural Handrails',
    subtitle: 'Residential steps & commercial ADA runs',
    description:
      'Clean-welded interior and exterior iron railings, balcony guards, and commercial ADA handrails fabricated to exact riser angles and local building codes.',
    specs: ['Code-Compliant Grip', 'Core-Drilled Anchoring', 'Scroll or Modern Bar'],
    image: '/images/custom-handrails.jpg',
  },
  {
    id: 'staircases',
    number: '03',
    title: 'Steel Staircases & Mezzanines',
    subtitle: 'Floating stairs, stringers & industrial platforms',
    description:
      'Precision plate-steel stringers, exterior egress stairs, and commercial mezzanine platforms engineered for rigidity, clean sightlines, and rapid on-site erection.',
    specs: ['Laser-Measured Fit', 'OSHA Load Rated', 'Shop & Field Erected'],
    image: '/images/steel-staircase.jpg',
  },
  {
    id: 'farm',
    number: '04',
    title: 'Farm & Equipment Repair',
    subtitle: 'Buckets, trailers, hitches & structural fixes',
    description:
      'Dependable hard-working weld repairs for tractors, bush hogs, excavator buckets, flatbed trailers, and heavy steel frames — in our shop or directly in your field.',
    specs: ['AR400 Wear Plating', '7018 Multi-Pass Welds', 'Fast Turnaround'],
    image: '/images/farm-repair.jpg',
  },
]

export const MOBILE_CAPABILITIES = [
  {
    title: 'Self-Contained Power Rig',
    detail: 'Engine-driven welder & air compressor unit operates anywhere across farms, estates, and active jobsites.',
  },
  {
    title: 'Multi-Process Field Welding',
    detail: 'SMAW (Stick), FCAW (Flux-Core), MIG, and oxy-fuel/plasma cutting for thick plate, structural beams, and repairs.',
  },
  {
    title: 'Heavy Equipment Dispatch',
    detail: 'Cracked loader arms, torn trailer decks, worn bucket edges, broken hitch mounts, and steel fence gates repaired on site.',
  },
  {
    title: 'Same-Day Emergency Triage',
    detail: 'Direct call or text to (919) 879-0029 connects you straight to the fabricator—no call center or automated runaround.',
  },
]

export const CREDENTIALS = [
  {
    code: 'AWS D1.1',
    title: 'Structural Welding Standards',
    detail: 'Every load-bearing weld, handrail mount, and mezzanine connection is executed to commercial structural weld quality.',
  },
  {
    code: 'ADA / IBC',
    title: 'Commercial Code Compliance',
    detail: 'Handrails, guardrails, and egress staircases fabricated to graspability, spacing, and height standards for clean inspections.',
  },
  {
    code: 'COI READY',
    title: 'Commercial Contractor Ready',
    detail: 'Equipped to support general contractors, facility managers, and site supers with clear scopes, drawings, and schedules.',
  },
  {
    code: 'LOCAL NC',
    title: 'Smithfield & Johnston County',
    detail: 'Direct local accountability backed by custom shop fabrication and mobile service spanning a 50-mile Eastern NC radius.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Send Specs or Request a Site Visit',
    detail: 'Upload a sketch, blueprint, or phone photo via our quote form — or call/text (919) 879-0029 directly.',
  },
  {
    step: '02',
    title: 'Transparent Quote & Material Plan',
    detail: 'We confirm steel gauge, weld specification, finish option (primer or powder coat), timeline, and upfront project pricing.',
  },
  {
    step: '03',
    title: 'Precision Shop Fabrication',
    detail: 'Every cut, miter, scroll, and seam weld is built and inspected in-house before coating for razor-sharp fitment.',
  },
  {
    step: '04',
    title: 'Clean Installation & Final Walkthrough',
    detail: 'We anchor, plumb, test hardware, and touch up every contact point so the finished metalwork looks built for the next 50 years.',
  },
]

export const MATERIAL_OPTIONS = [
  'Carbon Steel (Powder-Coated)',
  'Ornamental Wrought Iron Style',
  'Heavy Structural HSS / I-Beam',
  'AR400 Wear Plate (Equipment)',
  'Galvanized / Exterior Primer',
  'Unsure — Need Recommendation',
]

export const PROJECT_TYPES = [
  'Custom Driveway Gate',
  'Exterior or Interior Handrails',
  'Steel Staircase / Mezzanine',
  'Farm or Heavy Equipment Repair',
  'Mobile On-Site Welding',
  'Commercial Structural Fabrication',
  'Other Custom Metalwork',
]
