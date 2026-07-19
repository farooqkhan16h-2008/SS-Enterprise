import { Service, Project, Testimonial, FAQItem } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'government-procurement',
    name: 'Government Procurement & GeM Orders',
    iconName: 'FileText',
    category: 'procurement',
    shortDesc: 'End-to-end procurement and L1-compliant custom product fulfillment through the Government e-Marketplace (GeM) portal.',
    longDesc: 'As a certified and highly-rated Government e-Marketplace (GeM) seller and partner, SS Enterprises & Technology facilitates direct, proprietary, and bid-based procurement of massive scales. We navigate complex bidding policies, L1 calculations, and strict delivery timelines for state and central government departments, railways, and PSUs, delivering exact OEM certified goods smoothly.',
    features: [
      'L1 compliance audits and specialized bid preparations',
      'Direct purchasing & customized custom-catalog uploads',
      'Rigorous adherence to GFR (General Financial Rules) standards',
      'Flawless documentation, invoicing, and post-sales audit logs'
    ],
    benefits: [
      'Drastically reduced procurement cycles with immediate GeM processing',
      'Absolute legal compliance safeguarding departments against auditing discrepancies',
      'Verified OEM original products backed by complete warranty logs',
      'Experienced liaison team based in Bihar and surrounding eastern corridors'
    ],
    process: [
      'Requirement analysis & product specification matching',
      'GeM custom catalog mapping or bidding portal registration',
      'Procurement, QC verification, and logistics scheduling',
      'Site delivery, official inspection, and final CRC (Consignee Receipt Certificate) clearance'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'it-infrastructure',
    name: 'Enterprise IT Infrastructure',
    iconName: 'Cpu',
    category: 'it_infrastructure',
    shortDesc: 'Designing and deploying state-of-the-art enterprise servers, workstations, storage systems, and complete computing grids.',
    longDesc: 'We build the backbone of corporate and administrative computing. From massive virtualized server arrays and high-availability enterprise SAN systems to heavy-duty engineering workstations, we supply, configure, and maintain hardware environments designed for uninterrupted runtime and maximum digital throughput.',
    features: [
      'Custom virtualization cluster builds (VMware, Hyper-V)',
      'Enterprise database and backup storage deployments (NAS, SAN)',
      'High-performance technical workstation builds for critical tasks',
      'High-end thermal-throttling diagnostics and hardware optimizations'
    ],
    benefits: [
      'Eliminated system downtime through high-availability hardware redundancy',
      'Highly scalable compute capacity to match five-year expansion roadmaps',
      'Optimized database reading speeds and secure, automatic offline backups',
      'Robust OEM warranties with guaranteed 4-hour technical response times'
    ],
    process: [
      'Existing workload profiling & storage calculation',
      'Hardware specification blue-printing and thermal engineering',
      'Staging configuration, stress-testing, and database installation',
      'Live migration, admin dashboard training, and handover'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'office-furniture',
    name: 'Ergonomic Office Furniture & Workstations',
    iconName: 'Armchair',
    category: 'office_workspace',
    shortDesc: 'Luxury modular desks, collaborative cubicles, premium executive cabin seating, and ergonomic task chair systems.',
    longDesc: 'Crafting spaces that inspire productivity. In collaboration with industry design leaders and premium materials, we supply modular linear desks, collaborative pods, executive desks, specialized boardrooms, and highly-adjustable ergonomic seating. Every element is planned to support healthy posture, optimal spacing, and peak aesthetic appeal.',
    features: [
      'High-density modular panel configurations (linear, 120-degree, back-to-back)',
      'Ergonomic seating with multi-lock synchronous mechanisms and mesh backs',
      'Imported premium executive cabin furniture with seamless wire-routing',
      'Commercial-grade materials resistant to high wear, impact, and heat'
    ],
    benefits: [
      'Up to 30% optimized floor-space utilization using intelligent modular layouts',
      'Enhanced team energy and health via ergonomic lumbar-support seating',
      'Stunning physical layout that establishes brand premiumness to visitors',
      'Modular layouts that can be easily dismantled, expanded, or reconfigured'
    ],
    process: [
      'On-site 2D layout planning and occupancy drafting',
      '3D material selection, leather/mesh matching, and color palette choosing',
      'Precision manufacturing and modular assembly logistics',
      'Professional installation, clean-up, and mechanical testing'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'networking-infrastructure',
    name: 'Structured Networking & Cabling',
    iconName: 'Network',
    category: 'it_infrastructure',
    shortDesc: 'High-speed copper and optical fiber cabling, intelligent network routing, gigabit switching, and full enterprise Wi-Fi.',
    longDesc: 'Data transmission must be instantaneous and flawless. SS Enterprises installs structured CAT6A/CAT7 copper cabling and high-bandwidth multi-mode optical fiber lines. We patch, label, and manage network closets and implement enterprise-grade Wi-Fi routers, access points, and hardware firewalls for unbreachable connectivity.',
    features: [
      'Certified copper and fiber installation with Fluke tester validations',
      'Centralized networking rack patching and overhead ladder routing',
      'Enterprise Wi-Fi 6/7 coverage with zero-handoff client roaming',
      'Fortified network firewall and VLAN segregation settings'
    ],
    benefits: [
      'Gigabit network speeds with close to 0ms latency drop-off',
      'Zero dead-zones in corporate administrative buildings',
      'Extremely clean, labeled wire racks that reduce troubleshooting times from hours to minutes',
      'Future-proofed cabling capable of supporting 10G network speeds'
    ],
    process: [
      'Heatmap generation and drop-point mapping',
      'Core cabling pulls, structural conduit layouts, and jack terminations',
      'Rack patching, switch configuration, and VLAN routing setup',
      'Fluke validation testing, Wi-Fi optimization, and labeling handoff'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cctv-surveillance',
    name: 'CCTV IP Surveillance & Security Control',
    iconName: 'ShieldCheck',
    category: 'electrical_security',
    shortDesc: 'High-definition network IP cameras, panoramic PTZ domes, AI-powered intrusion alerts, and comprehensive storage walls.',
    longDesc: 'Protecting your corporate and administrative assets. We install modern UHD IP camera configurations, panoramic Pan-Tilt-Zoom (PTZ) optical cameras, automatic license-plate readers, and smart AI monitoring. Every stream routes back to centralized network video recorders (NVR) and custom wall-mounted control monitors.',
    features: [
      'High-definition IP cameras with color night-vision & wide dynamic range',
      'AI analytic alerts: tripwire zones, face profiling, and crowd sizing',
      'Massive array RAID-configured NVRs with up to 180-day storage cycles',
      'Authorized secure remote viewing setups on mobiles and remote offices'
    ],
    benefits: [
      'Complete 24/7/365 asset visualization with absolute blind-spot elimination',
      'Proactive crime prevention with instant smart alert feeds to security phones',
      'Secure, legally-binding evidence streams backed by military-grade encryption',
      'Extremely low storage overhead using smart H.265+ compression systems'
    ],
    process: [
      'Blindspot analysis and focal-length camera mapping',
      'Conduit installation and security networking drop pulls',
      'Camera mounting, calibration, and smart tripwire programming',
      'NVR RAID initialization, user-permissions routing, and drill-tests'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'interior-fitout',
    name: 'Turnkey Interior Fit-Out & False Ceilings',
    iconName: 'Layers',
    category: 'office_workspace',
    shortDesc: 'Complete workspace interior transformations, modular glass partitions, acoustic gypsum ceilings, and luxury flooring.',
    longDesc: 'We turn concrete shells into breathtaking, modern, fully functional corporate interiors. Our turnkey interior fit-out services include acoustic gypsum board false ceilings, smart LED ambient channels, modern glass partitions, custom wall panelings, corporate-grade carpet tiles, and seamless HVAC ducting integrations.',
    features: [
      'Sleek frameless glass partitions for light diffusion and acoustic separation',
      'Gypsum false ceilings with custom LED cove lighting and central fixtures',
      'Acoustic wall paneling and customized fabric-wrapped baffle boards',
      'Industrial-grade carpet tiles, wooden panel laminates, and vinyl sheets'
    ],
    benefits: [
      'Single-point contractor management (zero scheduling overlap issues)',
      'Acoustic balance preventing voice leakages across meeting boards',
      'Sublime office aesthetics that directly boost staff focus and pride',
      'Optimized thermal energy retention reducing HVAC load up to 20%'
    ],
    process: [
      '3D interior modeling, space flows, and moodboard alignment',
      'Civil structures, glass framework layouts, and electrical routing',
      'False ceiling framing, plastering, custom paint layers, and flooring',
      'Final visual touchups, acoustic testing, and furniture placement'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'electrical-solutions',
    name: 'Commercial Electrical & UPS Systems',
    iconName: 'Zap',
    category: 'electrical_security',
    shortDesc: 'Heavy-duty power distribution boards, backup power lines, online UPS configurations, and digital smart panel boards.',
    longDesc: 'Power is the lifeblood of infrastructure. We install robust, safe commercial electrical power systems, custom distribution panels (DB), auto-transfer switches (AMF), and comprehensive power backings. We deploy customized Online and Line-Interactive UPS systems complete with maintenance-free battery racks for absolute power continuity.',
    features: [
      'Premium fire-retardant low-smoke (FRLS) copper wiring throughout',
      'Industrial grade distribution boards, MCB arrays, and earth chambers',
      'Online double-conversion UPS systems with high power factor ratings',
      'Intelligent surge suppression grids shielding expensive IT assets'
    ],
    benefits: [
      '0ms microsecond transfer times protecting server clusters from reboots',
      'Complete elimination of voltage sags, power spikes, and line-noises',
      'Certified fire-safe wiring grids that adhere to national electricity codes',
      'Extremely clear diagnostic breaker panels with digital current metrics'
    ],
    process: [
      'Total electrical wattage and load-balancing analysis',
      'Conduit running, main cable pulling, and breaker board installations',
      'UPS battery sizing, cooling placement, and transfer testing',
      'Infrared thermal scanning, earth-resistance tests, and certified clearance'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'server-rack-installation',
    name: 'Server Rack & Data Closet Solutions',
    iconName: 'Server',
    category: 'it_infrastructure',
    shortDesc: 'Acoustic server enclosures, structural network closets, custom PDU deployments, and optimized server cable paths.',
    longDesc: 'The physical hub of your intelligence. We install professional server enclosure racks (9U, 12U, 24U, 42U) complete with vertical cable organizers, high-CFM exhaust fan systems, intelligence Power Distribution Units (PDUs), and automated environmental smoke/heat monitoring systems.',
    features: [
      'Premium cold-rolled steel server enclosures with perforated doors',
      'Integrated structural brush panels preventing hot-air circular backflows',
      'Smart metered PDUs supporting individual outlet monitoring',
      'Comprehensive fiber spool drawers for optical lead protections'
    ],
    benefits: [
      'Up to 15°C cooler hardware runtime, doubling processor life spans',
      'Perfect physical security through premium deadbolt glass cabinets',
      'Sleek cable organization allowing swift module changes in seconds',
      'Dust-filtered incoming airflow ensuring clean internal motherboards'
    ],
    process: [
      'Equipment sizing, spacing, and PDU wattage planning',
      'Bolt-down seismic anchoring of heavy frame server structures',
      'PDU wiring, patch panel mounts, and fiber-spooling adjustments',
      'Fan diagnostic checks, cooling circulation analysis, and secure locking'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'computer-printer-supply',
    name: 'Computer & Heavy-duty Printer Supply',
    iconName: 'Printer',
    category: 'procurement',
    shortDesc: 'Bulk enterprise laptop sourcing, digital workstations, heavy multi-function printing stations, and thermal printers.',
    longDesc: 'SS Enterprises supplies computing fleets and commercial multi-function print networks. In direct tier-1 alliance with top manufacturers like HP, Canon, Dell, and Lenovo, we provide administrative offices with responsive hardware complete with pre-configured software sheets, secure BIOS locks, and immediate local service.',
    features: [
      'Bulk laptop fleets configured with enterprise Windows Pro and pre-sets',
      'High-speed network printing clusters with PIN-secured printing controls',
      'Dedicated label printers, wide-format plotters, and fast barcode units',
      'Certified original consumables (toners, drums, cartridges) in bulk'
    ],
    benefits: [
      'Massive cost savings on fleet sourcing through direct OEM-tier pricing',
      'Instant productivity with systems shipped fully loaded with necessary tools',
      'Secure workplace print environments preventing critical physical data leaks',
      'Reliable, next-day hardware swaps for any system failures'
    ],
    process: [
      'Fleet usage profile sizing & print volume analysis',
      'Manufacturer bidding allocations and shipping logistics',
      'Asset tagging, BIOS password setup, and operating system loading',
      'On-site client desk positioning, network driver sync, and instruction'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'amc-services',
    name: 'Enterprise AMC (Annual Maintenance Contracts)',
    iconName: 'Wrench',
    category: 'it_infrastructure',
    shortDesc: 'Comprehensive preventative maintenance contracts for office IT, server racks, CCTV grids, UPS batteries, and network nodes.',
    longDesc: 'Infrastructure fails without care. Our comprehensive Annual Maintenance Contracts (AMC) shield government, corporate, and banking centers from operational disruption. We perform regular hardware cleaning, diagnostic software checks, battery load testings, and firmware upgrades, ensuring your capital assets run flawlessly.',
    features: [
      'SLA agreements supporting up to 2-hour immediate critical system responses',
      'Preventative monthly on-site physical cleanings and wiring tunings',
      'Unlimited emergency calls with dedicated engineers assigned to you',
      'Detailed monthly system health cards and upgrade suggestions'
    ],
    benefits: [
      'Guaranteed 99.9% uptime of servers, CCTV loops, and office equipment',
      'Completely predictable maintenance budgets avoiding expensive emergency fees',
      'Extended hardware lifecycle of systems saving massive capital over time',
      'Experienced engineers who understand your system topology intimately'
    ],
    process: [
      'Comprehensive system audit, topology documentation, and status cataloging',
      'SLA custom drafting to match organizational urgency curves',
      'Monthly scheduled preventative service routines and diagnostic sweeps',
      '24/7/365 emergency technical response dispatching and hardware replacement'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'railway-command-center',
    name: 'Integrated Command & Control Network',
    category: 'IT Infrastructure',
    client: 'East Central Railway Division',
    location: 'Bihar, India',
    beforeUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80', // Cluttered network area
    afterUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80', // Glowing high-end server room
    description: 'Transforming a chaotic, unmanaged divisional IT hub into an enterprise-grade digital command room. SS Enterprises overhaul and consolidated the active networking, deployed high-density cold-rolled server racks, established unbreachable CCTV surveillance command screens, and implemented a high-capacity online UPS backgrid.',
    challenge: 'The existing division hub was suffering from spontaneous server drop-offs due to cable mess, dust-choked servers, fluctuating local voltage, and lack of visual command screens. Sourcing had to comply strictly with GeM L1 guidelines while delivering high-end networking.',
    solution: 'Designed and implemented a modular glass-partitioned Server Suite. Organized 500+ network drops using structured CAT6A conduits, anchored 42U Server Racks, deployed active dual-mode fiber connections, fitted an array of UHD monitoring screens, and configured a 20KVA double-conversion Online UPS bank.',
    stats: [
      { label: 'Network Uptime', value: '99.99%' },
      { label: 'Cooling Efficiency', value: '+42%' },
      { label: 'Cable Chaos', value: '-100%' }
    ],
    details: [
      { label: 'Project Cost', value: '₹48 Lakhs' },
      { label: 'Completion Time', value: '45 Days' },
      { label: 'Racks Fitted', value: '42U Heavy Steel x3' },
      { label: 'Standards Met', value: 'ISO 27001, GFR Compliant' }
    ],
    galleryUrls: [
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'sbi-regional-office',
    name: 'Turnkey Administrative Workplace Fit-Out',
    category: 'Office & Interiors',
    client: 'State Bank of India Regional Office',
    location: 'Saran District, Bihar',
    beforeUrl: 'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80', // Old dusty workspace
    afterUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', // Super premium interior
    description: 'A complete architectural, interior, and furniture overhaul for 12,000 sq ft of commercial banking administrative floor space. Built sleek acoustic ceiling grids, installed frameless soundproof glass office blocks, laid heavy traffic carpet tiles, and populated the site with modular ergonomic workstations.',
    challenge: 'The administrative wing was cluttered, noisy, dark, and lacked structural cabling paths. Staff reported back strain from low-grade seating, and client consultation spaces had poor privacy buffers.',
    solution: 'Designed an open-concept flow framed by frameless sound-segregating glass walls. Configured modular linear linear desks with built-in desktop network boxes. Fitted high-end mesh task chairs with synchronous lumbar controls and built a premium cove-light false ceiling.',
    stats: [
      { label: 'Seating Sourced', value: '140 Workstations' },
      { label: 'Space Optimization', value: '+35%' },
      { label: 'Ambient Lighting', value: '750 Lux Avg' }
    ],
    details: [
      { label: 'Project Cost', value: '₹62 Lakhs' },
      { label: 'Execution Period', value: '60 Days' },
      { label: 'Materials Sourced', value: 'Acoustic Glass, Gypsum, Steel' },
      { label: 'Furniture Tier', value: 'Luxury Ergonomic Series' }
    ],
    galleryUrls: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'state-engineering-college',
    name: 'Next-Gen Smart Classroom & IT Lab Grid',
    category: 'Government & PSU',
    client: 'State College of Engineering & Technology',
    location: 'Patna Region, Bihar',
    beforeUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80', // Old traditional classroom
    afterUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80', // Modern high-tech computer lab
    description: 'Deployment of 12 smart classrooms equipped with intelligent touch displays, motorized digital podiums, and a high-performance computer engineering laboratory hosting 80 unified workstation systems.',
    challenge: 'Outdated learning methods, rustic desks, fluctuating power that crashed motherboards, and unstable network grids. Sourcing was restricted to GeM bidding frameworks with tight L1 constraints.',
    solution: 'Procured and installed 86-inch UHD smart interactive flat displays with multi-touch capacity. Supplied HP Intel Core i7 fleet workstations, built dynamic anti-surge industrial electrical grids with 30KVA Online UPS, and fitted heavy-duty modular training tables.',
    stats: [
      { label: 'Smart Rooms Built', value: '12 Classrooms' },
      { label: 'IT Workstations', value: '80 Systems' },
      { label: 'Power Backup', value: '180 Mins Backup' }
    ],
    details: [
      { label: 'Project Value', value: '₹55 Lakhs' },
      { label: 'Bidding Class', value: 'Open GeM Bid L1 Winner' },
      { label: 'Processor Fleet', value: 'Intel Core i7 Gen-13' },
      { label: 'Interactive Tech', value: 'Infrared Multi-Touch boards' }
    ],
    galleryUrls: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'district-court-surveillance',
    name: 'Unified CCTV Surveillance Network & Server Rack Overhaul',
    category: 'CCTV & Security',
    client: 'District Administrative & Judicial Court',
    location: 'Khairah & Saran Civil Complex',
    beforeUrl: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80', // Old dusty corridor area
    afterUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80', // Clean camera corridor
    description: 'Deployment of a high-security IP CCTV surveillance net of 150+ ultra-definition cameras throughout courtroom zones, judicial offices, perimeter zones, and public corridors. Configured unified RAID-6 server banks for absolute video safety.',
    challenge: 'Securing a sprawling civil campus with multiple entry arches, blind spots in records storage, zero footage capture after dusk, and fragile power lines that disrupted recording.',
    solution: 'Fitted 4MP outdoor varifocal bullet cameras and low-light dome cameras. Routed power via armored commercial cabling back to a central 24U Server Rack. Installed twin 16-channel NVR arrays and programmed intelligent perimeter boundary crossing alerts.',
    stats: [
      { label: 'Cameras Mounted', value: '154 HD IP Nodes' },
      { label: 'Storage Retention', value: '90 Days RAID-6' },
      { label: 'Night Sight Range', value: '50 Meters' }
    ],
    details: [
      { label: 'Project Value', value: '₹34 Lakhs' },
      { label: 'Enclosure Size', value: '24U Acoustic Steel x2' },
      { label: 'Camera Technology', value: 'H.265+, Color Night-Vision' },
      { label: 'Surveillance Wall', value: '55-inch UHD Screen Matrix' }
    ],
    galleryUrls: [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'R. K. Mishra',
    designation: 'Senior Divisional Signal & Telecom Engineer',
    organization: 'East Central Railway Division',
    quote: 'SS Enterprises & Technology exceeded our technical mandates. They designed the command server room from scratch, handled structured cabling flawlessly under GFR compliance, and delivered exact specification OEM parts. Their technical acumen is unmatched in Bihar.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Dr. S. K. Singh',
    designation: 'Director of Academic Infrastructure',
    organization: 'State College of Engineering',
    quote: 'Winning our open GeM Bid, SS Enterprises executed the smart classroom project within record time. Sourcing 80 computing fleets, setting up interactive panels, and routing clean earth-wiring was done with maximum professional standard. Exceptional after-sales service too!',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Anupama Roy',
    designation: 'Assistant General Manager (Infrastructure)',
    organization: 'SBI Regional Administrative Office',
    quote: 'The turnkey office interior and ergonomics design created by SS Enterprises transformed our workplace morale. Floor space optimization went up 35%, and the acoustic partition glass blocks are sublime. Outstanding craft.',
    rating: 5
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Are you a registered seller on the Government e-Marketplace (GeM)?',
    answer: 'Yes, SS Enterprises & Technology is a certified, fully compliant, and registered GeM seller. We actively participate in open tenders, custom-bid preparations, L1-based proprietary purchases, and direct orders across Indian railways, public sector undertakings, banking centers, and government departments.'
  },
  {
    id: 'faq-2',
    question: 'What regions do you serve in India?',
    answer: 'Our corporate headquarters and warehousing are located in Saran, Bihar. We primarily serve Government, PSU, and corporate clients throughout Bihar, Jharkhand, West Bengal, Uttar Pradesh, and neighboring eastern administrative zones. For major projects, we deploy operations nationwide.'
  },
  {
    id: 'faq-3',
    question: 'Do you offer turnkey solutions for complete office setups?',
    answer: 'Absolutely. We specialize in comprehensive, single-contract office setup. This includes civil and interior fit-out (false ceilings, partitioning, flooring), commercial FRLS wiring, structured network fiber cabling, CCTV security arrays, server racks, server/computing workstations, and modular office furniture.'
  },
  {
    id: 'faq-4',
    question: 'Do your products carry official OEM warranties?',
    answer: 'Yes, every product we supply—whether computing systems (HP, Dell, Lenovo), printing stations (Canon, HP), server components, networking active parts (Cisco, D-Link), or commercial UPS units—is procured directly from official authorized manufacturer lines and carries complete official OEM warranty cards.'
  },
  {
    id: 'faq-5',
    question: 'What is your turnaround SLA for Annual Maintenance Contracts (AMC)?',
    answer: 'We offer highly responsive, tiered service level agreements (SLAs). For critical networks, server rooms, and banking IT loops, our AMC guarantees a technical specialist will be dispatched on-site within 2 to 4 hours of fault logging. We also include proactive monthly diagnostic preventative visits.'
  }
];

export const CLIENT_LOGOS = [
  { name: 'Indian Railways', logoText: 'IR', desc: 'East Central Railway Division' },
  { name: 'State Bank of India', logoText: 'SBI', desc: 'Regional Administrative Offices' },
  { name: 'Govt e-Marketplace', logoText: 'GeM', desc: 'Authorized Procurement Vendor' },
  { name: 'PSUs & Undertakings', logoText: 'PSU', desc: 'State Corporates & Councils' },
  { name: 'Engineering Colleges', logoText: 'SEC', desc: 'State Academic Centers' },
  { name: 'District Civil Courts', logoText: 'DCC', desc: 'Judicial & Office Complexes' }
];

export const COMPANY_STATS = [
  { value: 120, label: 'Projects Completed', suffix: '+' },
  { value: 45, label: 'Government Departments Served', suffix: '+' },
  { value: 99.9, label: 'Project SLA Adherence', suffix: '%' },
  { value: 10, label: 'Years of Technical Craft', suffix: '+' }
];
