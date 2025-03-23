export interface NavMenuItem {
  label: string;
  path: string;
}

export interface MegaMenuSection {
  title: string;
  items: NavMenuItem[];
}

export interface NavLink {
  title: string;
  path: string;
  megaMenu?: MegaMenuSection[];
}

export const navLinks: NavLink[] = [
  { 
    title: 'Services', 
    path: '#services',
    megaMenu: [
      {
        title: 'Tracking Solutions',
        items: [
          { label: 'Real-time GPS Tracking', path: '#' },
          { label: 'Satellite Communication', path: '#' },
          { label: 'Asset Monitoring', path: '#' },
        ]
      },
      {
        title: 'Management Tools',
        items: [
          { label: 'Fleet Dashboard', path: '#' },
          { label: 'Maintenance Scheduler', path: '#' },
          { label: 'Driver Management', path: '#' },
        ]
      },
      {
        title: 'Security Features',
        items: [
          { label: 'Theft Recovery', path: '#' },
          { label: 'Remote Immobilization', path: '#' },
          { label: 'Security Alerts', path: '#' },
        ]
      }
    ]
  },
  { 
    title: 'Industries', 
    path: '#industries',
    megaMenu: [
      {
        title: 'Transportation',
        items: [
          { label: 'Logistics & Shipping', path: '#' },
          { label: 'Public Transit', path: '#' },
          { label: 'Ride Sharing Services', path: '#' },
        ]
      },
      {
        title: 'Specialized Sectors',
        items: [
          { label: 'Construction', path: '#' },
          { label: 'Agriculture', path: '#' },
          { label: 'Emergency Services', path: '#' },
        ]
      },
      {
        title: 'Government & Public',
        items: [
          { label: 'Law Enforcement', path: '#' },
          { label: 'Military Transport', path: '#' },
          { label: 'Utility Vehicles', path: '#' },
        ]
      }
    ]
  },
  { 
    title: 'Solutions', 
    path: '#solutions',
    megaMenu: [
      {
        title: 'Data & Analytics',
        items: [
          { label: 'AI-Powered Insights', path: '#' },
          { label: 'Predictive Maintenance', path: '#' },
          { label: 'Performance Reporting', path: '#' },
        ]
      },
      {
        title: 'Connectivity',
        items: [
          { label: 'Global Coverage', path: '#' },
          { label: 'IoT Integration', path: '#' },
          { label: 'Custom API Solutions', path: '#' },
        ]
      },
      {
        title: 'Enterprise Solutions',
        items: [
          { label: 'Large Fleet Management', path: '#' },
          { label: 'Multi-location Tracking', path: '#' },
          { label: 'Custom Implementation', path: '#' },
        ]
      }
    ]
  },
  { title: 'About', path: '#about' },
  { title: 'Contact', path: '/contact' },
];

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80',
    title: 'Secure Your Fleet with Advanced AI & Satellite Technology',
    description: 'onSAT delivers premium fleet management solutions powered by cutting-edge technology to optimize operations and enhance security worldwide.',
  },
  {
    image: 'https://media.licdn.com/dms/image/v2/D4D12AQEG2aR4fsy9GA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1677497622392?e=2147483647&v=beta&t=seG0p0z2Yl_726K9UPB79TqmitSrXq4x1YEN8xUW3Hk',
    title: 'Real-time Fleet Monitoring & Analytics',
    description: 'Get comprehensive insights into your fleet operations with our state-of-the-art telematics solutions.',
  },
  {
    image: 'https://uffizio.com/wp-content/uploads/2024/02/ADAS-50-1.jpg',
    title: 'AI-Powered Fleet Management',
    description: 'Leverage artificial intelligence to optimize routes, improve driver safety, and reduce operational costs.',
  },
];

export const serviceItems = [
  {
    icon: 'satellite',
    title: 'Satellite Tracking',
    description: 'Global positioning with advanced satellite technology for real-time location tracking of your fleet anywhere in the world.',
  },
  {
    icon: 'brain',
    title: 'AI-Powered Analytics',
    description: 'Intelligent data analysis and predictive maintenance recommendations to optimize fleet performance and reduce costs.',
  },
  {
    icon: 'shield',
    title: 'Advanced Security',
    description: 'Comprehensive vehicle security with real-time alerts, remote immobilization, and theft recovery services.',
  },
  {
    icon: 'line-chart',
    title: 'Performance Optimization',
    description: 'Detailed insights into driver behavior, fuel efficiency, and route optimization to maximize operational performance.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile Fleet Management',
    description: 'Manage your entire fleet on-the-go with our intuitive mobile app, providing real-time access to critical data.',
  },
  {
    icon: 'cog',
    title: 'Maintenance Management',
    description: 'Automated service scheduling, maintenance alerts, and detailed vehicle health reports to prevent costly breakdowns.',
  },
];

export const industryItems = [
  {
    icon: 'truck',
    title: 'Logistics',
    description: 'Optimize your fleet operations with real-time tracking and advanced analytics.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'school',
    title: 'Education',
    description: 'Ensure student safety with advanced school bus tracking and monitoring.',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=1974&auto=format&fit=crop'
  },
  {
    icon: 'hospital',
    title: 'Healthcare',
    description: 'Streamline medical transportation and equipment tracking for better patient care.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop'
  },
  {
    icon: 'shield',
    title: 'Security',
    description: 'Enhance security operations with advanced vehicle and personnel tracking.',
    image: 'https://images.unsplash.com/photo-1639322537231-2f206e06af84?q=80&w=1964&auto=format&fit=crop'
  },
  {
    icon: 'plane',
    title: 'Aviation',
    description: 'Optimize ground support equipment and airport vehicle management.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop'
  },
  {
    icon: 'factory',
    title: 'Manufacturing',
    description: 'Enhance production efficiency with comprehensive asset tracking.',
    image: 'https://images.unsplash.com/photo-1621905252472-943afaa20e20?q=80&w=2069&auto=format&fit=crop'
  },
  {
    icon: 'building',
    title: 'Construction',
    description: 'Track and manage construction equipment and vehicles efficiently.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'hammer',
    title: 'Mining',
    description: 'Optimize mining operations with advanced vehicle and equipment tracking.',
    image: 'https://www.mining.com/wp-content/uploads/2023/09/AdobeStock_310088430-1024x728.jpeg'
  },
];

export const solutionFeatures = [
  {
    icon: 'map-pin',
    title: 'Real-time Tracking',
    description: 'Monitor your fleet\'s location with precision GPS technology and satellite connectivity.',
  },
  {
    icon: 'gauge',
    title: 'Performance Metrics',
    description: 'Comprehensive analytics on fuel usage, driving patterns, and vehicle health.',
  },
  {
    icon: 'bell',
    title: 'Instant Alerts',
    description: 'Receive notifications for critical events, maintenance needs, and security concerns.',
  },
];

export const testimonials = [
  {
    quote: 'onSAT\'s technology has transformed logistics across our African operations. Their satellite coverage in remote areas allowed us to track shipments where no other system worked.',
    name: 'Amara Okonkwo',
    position: 'Director of Operations, PanAfrican Logistics',
    image: 'https://randomuser.me/api/portraits/women/79.jpg'
  },
  {
    quote: 'After implementing onSAT\'s solution, our mining fleet efficiency improved by 35%. Their hardware withstands the harshest conditions in our operations throughout Cameroon.',
    name: 'Emmanuel Nkosi',
    position: 'Fleet Manager, CamMining Corp',
    image: 'https://randomuser.me/api/portraits/men/66.jpg'
  },
  {
    quote: 'The security features have been critical for our business. We recovered four stolen trucks within days of installation, saving us millions in potential losses.',
    name: 'Fatima Diallo',
    position: 'Security Director, TransSahara Freight',
    image: 'https://randomuser.me/api/portraits/women/59.jpg'
  },
  {
    quote: 'Implementing onSAT\'s fleet management system across our 120+ vehicles has been transformative for our business operations throughout West Africa. The customer service team has been exceptional.',
    name: 'David Okafor',
    position: 'Logistics Director, AfriDeliver',
    image: 'https://randomuser.me/api/portraits/men/22.jpg'
  },
  {
    quote: 'onSAT\'s AI-powered analytics helped us identify optimal routes through challenging terrain, reducing fuel consumption by 28% and improving delivery times significantly.',
    name: 'Nala Mbeki',
    position: 'Operations Manager, Cape Town Express',
    image: 'https://randomuser.me/api/portraits/women/89.jpg'
  }
];

export const stats = [
  { value: '1000+', label: 'Active Clients' },
  { value: '35+', label: 'Countries Served' },
  { value: '250,000+', label: 'Vehicles Tracked' },
  { value: '98.7%', label: 'Client Retention' },
];

export const contactInfo = [
  {
    icon: 'map-pin',
    title: 'Address',
    content: '1234 Tech Boulevard, Innovation District\nSan Francisco, CA 94105',
  },
  {
    icon: 'phone',
    title: 'Phone',
    content: '+1 (555) 123-4567',
  },
  {
    icon: 'mail',
    title: 'Email',
    content: 'info@onsat.tech',
  },
];

export const globalOffices = [
  {
    region: 'North America',
    locations: ['USA', 'Canada'],
    coordinates: [{ lat: 37.09, lng: -95.71 }, { lat: 56.13, lng: -106.35 }]
  },
  {
    region: 'Africa',
    locations: ['South Africa', 'Cameroon', 'Ivory Coast', 'Gabon', 'Congo'],
    coordinates: [
      { lat: -30.56, lng: 22.94 }, 
      { lat: 7.37, lng: 12.35 }, 
      { lat: 7.54, lng: -5.55 },
      { lat: -0.80, lng: 11.61 },
      { lat: -0.23, lng: 15.83 }
    ]
  },
  {
    region: 'Middle East',
    locations: ['Dubai, UAE'],
    coordinates: [{ lat: 25.20, lng: 55.27 }]
  },
];

export const caseStudies = [
  {
    id: 'transafrica-logistics',
    title: 'TransAfrica Logistics Achieves 35% Cost Reduction',
    brief: 'How a major African logistics company transformed operations across challenging terrains.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop',
    client: 'TransAfrica Logistics',
    industry: 'Logistics & Transportation',
    location: 'Pan-African Operations',
    challenge: 'TransAfrica Logistics faced significant challenges managing their fleet across diverse African terrains. With operations spanning 12 countries, they struggled with vehicle theft, inefficient routes in remote areas, and high fuel costs due to harsh conditions.',
    solution: 'onSAT implemented a comprehensive fleet management solution featuring satellite-based tracking that works in areas without cellular coverage, AI-powered route optimization for difficult terrain, and advanced security features including remote immobilization.',
    results: [
      '35% reduction in operational costs',
      '28% improvement in fuel efficiency',
      '4 stolen vehicles recovered within the first month',
      '41% decrease in maintenance expenses through predictive maintenance',
      'Real-time visibility across entire fleet regardless of location'
    ],
    testimonial: {
      quote: 'The onSAT solution has revolutionized our operations. We now have complete visibility of our fleet across all African territories, even in the most remote areas where we previously had zero connectivity.',
      author: 'Emmanuel Okafor',
      position: 'Director of Operations, TransAfrica Logistics'
    }
  },
  {
    id: 'cameroon-mining',
    title: 'Cameroon Mining Corp Enhances Safety & Efficiency',
    brief: 'How AI-powered vehicle monitoring transformed safety protocols in mining operations.',
    image: 'https://www.mining.com/wp-content/uploads/2023/09/AdobeStock_310088430-1024x728.jpeg',
    client: 'Cameroon Mining Corporation',
    industry: 'Mining',
    location: 'Cameroon',
    challenge: 'Cameroon Mining Corporation needed to improve safety standards and operational efficiency across their mining fleet. They faced challenges with monitoring driver behavior in hazardous conditions, tracking assets in remote mining sites, and preventing unauthorized vehicle use.',
    solution: 'onSAT deployed their specialized mining solution featuring AI-powered driver monitoring systems, rugged tracking devices designed for extreme mining conditions, geofencing capabilities for restricted areas, and maintenance scheduling optimized for heavy equipment.',
    results: [
      '63% reduction in safety incidents',
      '42% improvement in equipment utilization',
      'Near-complete elimination of unauthorized vehicle use',
      'Annual maintenance costs reduced by 37%',
      'Extended equipment lifespan averaging 3 additional years'
    ],
    testimonial: {
      quote: 'The implementation of onSAT\'s technology has transformed our mining operations. The early alerts for potential equipment failures alone have saved us millions in replacement costs and downtime.',
      author: 'Jean-Paul Ndongo',
      position: 'Head of Operations, Cameroon Mining Corporation'
    }
  },
  {
    id: 'government-fleet',
    title: 'Government Fleet Security Transformation',
    brief: 'How a government agency secured their sensitive operations with advanced telematics.',
    image: 'https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?q=80&w=2070&auto=format&fit=crop',
    client: 'West African Government Agency',
    industry: 'Government & Security',
    location: 'West Africa',
    challenge: 'A government security agency needed to enhance the protection of their vehicle fleet used for sensitive operations. They required military-grade security, offline operations capability, and defense against tampering attempts.',
    solution: 'onSAT implemented their government-grade security solution featuring tamper-proof hardware with multiple authentication layers, encrypted satellite communications, continuous vehicle health monitoring, and emergency response protocols with immobilization options.',
    results: [
      '100% success rate in preventing unauthorized access',
      'All tampering attempts automatically detected and reported',
      'Zero communication blackouts during critical operations',
      'Complete audit trail for all vehicle movements',
      'Significantly enhanced operational security posture'
    ],
    testimonial: {
      quote: 'The security features provided by onSAT exceed our stringent requirements. The ability to maintain secure communications and total fleet visibility during sensitive operations has been invaluable.',
      author: 'Security Official',
      position: 'West African Government Agency'
    }
  }
];

export const footerLinks = {
  solutions: [
    { name: 'Satellite Tracking', href: '#' },
    { name: 'AI Analytics', href: '#' },
    { name: 'Fleet Security', href: '#' },
    { name: 'Maintenance Management', href: '#' },
    { name: 'Driver Safety', href: '#' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Contact', href: '#contact' },
  ],
  legal: [
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'GDPR Compliance', href: '#' },
    { name: 'Security', href: '#' },
  ],
};
