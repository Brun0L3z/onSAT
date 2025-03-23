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
    image: 'https://images.unsplash.com/photo-1609520505218-7421fc67e75d?q=80&w=1974&auto=format&fit=crop'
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
    image: 'https://images.unsplash.com/photo-1503594384566-461fe159fb5f?q=80&w=1974&auto=format&fit=crop'
  },
  {
    icon: 'hammer',
    title: 'Mining',
    description: 'Optimize mining operations with advanced vehicle and equipment tracking.',
    image: 'https://images.unsplash.com/photo-1619641805634-b867f947e31d?q=80&w=1964&auto=format&fit=crop'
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
    quote: 'onSAT has revolutionized how we manage our delivery fleet. Real-time tracking and analytics have improved our delivery times by 23% and reduced fuel costs significantly.',
    name: 'Sarah Johnson',
    position: 'Operations Director, QuickShip Logistics',
    image: 'https://randomuser.me/api/portraits/women/24.jpg'
  },
  {
    quote: 'The security features alone have paid for the service multiple times over. We\'ve recovered three stolen vehicles and prevented numerous unauthorized uses with immediate alerts.',
    name: 'Michael Chen',
    position: 'Fleet Manager, Metro Construction',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    quote: 'The AI-powered maintenance predictions have been remarkably accurate, helping us prevent breakdowns before they happen. Our fleet downtime has decreased by 78%.',
    name: 'Elena Rodriguez',
    position: 'CTO, Evergreen Transport',
    image: 'https://randomuser.me/api/portraits/women/42.jpg'
  },
  {
    quote: 'Implementing onSAT\'s fleet management system across our 120+ vehicles has been transformative for our business operations. The customer service team has been exceptional.',
    name: 'David Okafor',
    position: 'Logistics Director, AfriDeliver',
    image: 'https://randomuser.me/api/portraits/men/22.jpg'
  },
  {
    quote: 'What impressed me most was how quickly onSAT adapted their solution to meet our specific mining vehicle requirements. The durability of their hardware exceeds expectations.',
    name: 'Sophia Nguyen',
    position: 'VP Operations, Global Resources Inc',
    image: 'https://randomuser.me/api/portraits/women/65.jpg'
  },
  {
    quote: 'The integration with our existing systems was seamless. Their API documentation is comprehensive and the development team provided excellent support throughout the process.',
    name: 'James Wilson',
    position: 'IT Director, FastFreight Logistics',
    image: 'https://randomuser.me/api/portraits/men/52.jpg'
  },
  {
    quote: 'As a government agency, security was our primary concern. onSAT\'s advanced encryption and dedicated secure channels have given us complete confidence in their solution.',
    name: 'Maria Santos',
    position: 'Security Officer, Federal Transit Authority',
    image: 'https://randomuser.me/api/portraits/women/78.jpg'
  },
  {
    quote: 'Their satellite coverage in remote areas is unmatched. We\'ve maintained connection with our vehicles in areas where no other provider could offer reliable service.',
    name: 'Robert Taylor',
    position: 'Field Operations Manager, Arctic Research',
    image: 'https://randomuser.me/api/portraits/men/12.jpg'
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
