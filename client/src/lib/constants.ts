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
    image: 'https://news.mit.edu/sites/default/files/images/202106/MIT-Global-Broadband-01-PRESS.jpg',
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
    title: 'Logistics & Transportation',
    description: 'Optimize routes, monitor driver behavior, and ensure timely deliveries with our comprehensive logistics solutions.',
    image: 'https://images.pexels.com/photos/2449454/pexels-photo-2449454.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    icon: 'building',
    title: 'Corporate Fleets',
    description: 'Manage company vehicles efficiently with detailed usage reports, maintenance tracking, and expense management.',
    image: 'https://images.pexels.com/photos/327540/pexels-photo-327540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    icon: 'taxi',
    title: 'Ride-Sharing & Taxis',
    description: 'Enhance passenger safety, optimize driver assignments, and improve service quality with our advanced telematics.',
    image: 'https://images.pexels.com/photos/2928854/pexels-photo-2928854.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    icon: 'bus',
    title: 'Public Transportation',
    description: 'Improve schedule adherence, passenger information systems, and fleet efficiency for public transport operations.',
    image: 'https://images.pexels.com/photos/2148958/pexels-photo-2148958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    icon: 'tractor',
    title: 'Agriculture & Construction',
    description: 'Track heavy equipment, monitor usage patterns, and prevent theft with specialized industry solutions.',
    image: 'https://images.pexels.com/photos/5186437/pexels-photo-5186437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    icon: 'ambulance',
    title: 'Emergency Services',
    description: 'Enhance response times, optimize resource allocation, and ensure reliable operations for critical service fleets.',
    image: 'https://images.pexels.com/photos/3279197/pexels-photo-3279197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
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
  },
  {
    quote: 'The security features alone have paid for the service multiple times over. We\'ve recovered three stolen vehicles and prevented numerous unauthorized uses with immediate alerts.',
    name: 'Michael Chen',
    position: 'Fleet Manager, Metro Construction',
  },
  {
    quote: 'The AI-powered maintenance predictions have been remarkably accurate, helping us prevent breakdowns before they happen. Our fleet downtime has decreased by 78%.',
    name: 'Elena Rodriguez',
    position: 'CTO, Evergreen Transport',
  },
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
