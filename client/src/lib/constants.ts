export interface NavMenuItem {
  label: string;
  path: string;
  icon?: string;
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
  { title: 'Home', path: '/' },
  { title: 'About Us', path: '/about' },
  { title: 'Case Studies', path: '/case-studies' },
  { 
    title: 'Services', 
    path: '/services',
    megaMenu: [
      {
        title: 'Tracking Solutions',
        items: [
          { label: 'Real-time GPS Tracking', path: '/services#tracking', icon: 'map-pin' },
          { label: 'Satellite Communication', path: '/services#satellite', icon: 'satellite' },
          { label: 'Asset Monitoring', path: '/services#monitoring', icon: 'boxes' },
        ]
      },
      {
        title: 'Management Tools',
        items: [
          { label: 'Fleet Dashboard', path: '/services#dashboard', icon: 'layout-dashboard' },
          { label: 'Maintenance Scheduler', path: '/services#maintenance', icon: 'calendar' },
          { label: 'Driver Management', path: '/services#driver', icon: 'user' },
        ]
      },
      {
        title: 'Security Features',
        items: [
          { label: 'Theft Recovery', path: '/services#recovery', icon: 'shield-alert' },
          { label: 'Remote Immobilization', path: '/services#immobilization', icon: 'car' },
          { label: 'Security Alerts', path: '/services#alerts', icon: 'bell' },
        ]
      }
    ]
  },
  { 
    title: 'Industries', 
    path: '/industries',
    megaMenu: [
      {
        title: 'Transportation',
        items: [
          { label: 'Logistics & Shipping', path: '/industries#logistics', icon: 'truck' },
          { label: 'Public Transit', path: '/industries#transit', icon: 'bus' },
          { label: 'Ride Sharing Services', path: '/industries#rideshare', icon: 'car' },
        ]
      },
      {
        title: 'Specialized Sectors',
        items: [
          { label: 'Construction', path: '/industries#construction', icon: 'hard-hat' },
          { label: 'Agriculture', path: '/industries#agriculture', icon: 'tractor' },
          { label: 'Emergency Services', path: '/industries#emergency', icon: 'siren' },
        ]
      },
      {
        title: 'Government & Public',
        items: [
          { label: 'Law Enforcement', path: '/industries#law', icon: 'badge' },
          { label: 'Military Transport', path: '/industries#military', icon: 'shield' },
          { label: 'Utility Vehicles', path: '/industries#utility', icon: 'truck-flatbed' },
        ]
      }
    ]
  },
  { 
    title: 'Solutions', 
    path: '/solutions',
    megaMenu: [
      {
        title: 'Data & Analytics',
        items: [
          { label: 'AI-Powered Insights', path: '/solutions#ai', icon: 'brain-circuit' },
          { label: 'Predictive Maintenance', path: '/solutions#predictive', icon: 'wrench' },
          { label: 'Performance Reporting', path: '/solutions#reporting', icon: 'bar-chart' },
        ]
      },
      {
        title: 'Connectivity',
        items: [
          { label: 'Global Coverage', path: '/solutions#global', icon: 'globe' },
          { label: 'IoT Integration', path: '/solutions#iot', icon: 'chip' },
          { label: 'Custom API Solutions', path: '/solutions#api', icon: 'code' },
        ]
      },
      {
        title: 'Enterprise Solutions',
        items: [
          { label: 'Large Fleet Management', path: '/solutions#large-fleet', icon: 'layers' },
          { label: 'Multi-location Tracking', path: '/solutions#multi-location', icon: 'map' },
          { label: 'Custom Implementation', path: '/solutions#custom', icon: 'settings' },
        ]
      }
    ]
  },
  { title: 'Contact Us', path: '/contact' },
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
    fullDescription: 'Our satellite tracking technology ensures continuous visibility of your fleet regardless of location or local infrastructure. Using a network of global satellites, our solution provides reliable tracking even in the most remote areas, harsh environments, or regions with limited cellular coverage.',
    benefits: [
      'Continuous tracking in remote areas without cellular coverage',
      'Real-time position updates with configurable frequency',
      'Historical route playback for comprehensive journey analysis',
      'Accurate ETA calculations based on real-time conditions',
      'Reliable operation in all weather conditions and environments'
    ],
    useCases: [
      {
        industry: 'Remote Transportation',
        description: 'For vehicles operating in rural areas, deserts, mountains, or at sea, satellite tracking provides uninterrupted visibility regardless of cellular infrastructure limitations.'
      },
      {
        industry: 'International Logistics',
        description: 'Track cross-border shipments seamlessly without dealing with multiple cellular providers or coverage gaps when crossing different countries.'
      },
      {
        industry: 'Critical Operations',
        description: 'Ensure continuous monitoring of high-value assets, emergency vehicles, or security transports with redundant tracking systems that combine cellular and satellite technologies.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop'
  },
  {
    icon: 'brain',
    title: 'AI-Powered Analytics',
    description: 'Intelligent data analysis and predictive maintenance recommendations to optimize fleet performance and reduce costs.',
    fullDescription: 'Our artificial intelligence engine transforms the vast amounts of data collected from your vehicles into actionable insights. By analyzing patterns in driving behavior, vehicle performance, route efficiency, and maintenance history, our AI provides predictive recommendations to optimize operations and reduce costs.',
    benefits: [
      'Reduce maintenance costs with predictive maintenance scheduling',
      'Identify potential vehicle issues before they cause breakdowns',
      'Optimize routes based on historical traffic patterns and real-time conditions',
      'Improve driver safety through behavioral analysis and coaching',
      'Reduce fuel consumption with AI-optimized driving recommendations'
    ],
    useCases: [
      {
        industry: 'Large Fleet Operations',
        description: 'Process millions of data points daily to extract patterns and anomalies that human analysts might miss, providing fleet managers with clear, actionable insights for operational improvements.'
      },
      {
        industry: 'Logistics Optimization',
        description: 'Analyze historical delivery data, traffic patterns, weather conditions, and vehicle performance to automatically generate optimal routes and schedules for maximum efficiency.'
      },
      {
        industry: 'Preventive Fleet Maintenance',
        description: 'Monitor engine diagnostics, component wear patterns, and operating conditions to predict maintenance needs before failures occur, reducing downtime and repair costs.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'shield',
    title: 'Advanced Security',
    description: 'Comprehensive vehicle security with real-time alerts, remote immobilization, and theft recovery services.',
    fullDescription: 'Our advanced security features provide comprehensive protection for your vehicles and assets against theft, unauthorized use, and other security threats. Combining real-time monitoring, instant alerts, and remote control capabilities, we help you safeguard your fleet investments.',
    benefits: [
      'Immediate theft detection and recovery assistance',
      'Remote vehicle immobilization to prevent unauthorized use',
      'Geofence breach notifications for territory enforcement',
      'After-hours movement alerts for suspicious activity detection',
      'Driver authentication to prevent unauthorized vehicle access'
    ],
    useCases: [
      {
        industry: 'High-Value Asset Protection',
        description: 'Secure expensive vehicles and equipment with multi-layered protection including tamper-resistant hardware, motion detection, and remote shutdown capabilities.'
      },
      {
        industry: 'Fleet Security Management',
        description: 'Enforce company policies regarding vehicle use with geofencing, after-hours movement detection, and driver authentication to prevent misuse and unauthorized access.'
      },
      {
        industry: 'Theft Recovery',
        description: 'In the event of theft, precise tracking enables quick recovery with specialized hardware that continues functioning even if traditional components are disabled.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1550565118-3a14e8d0386f?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'line-chart',
    title: 'Performance Optimization',
    description: 'Detailed insights into driver behavior, fuel efficiency, and route optimization to maximize operational performance.',
    fullDescription: 'Our performance optimization tools provide comprehensive analytics and actionable insights to improve every aspect of your fleet operations. From driver behavior to fuel efficiency and route planning, we help you identify opportunities for operational improvements and cost savings.',
    benefits: [
      'Reduce fuel consumption by up to 25% through driving behavior analysis',
      'Minimize idle time with automated monitoring and driver coaching',
      'Optimize routes to reduce mileage and increase productive time',
      'Improve vehicle longevity through driving style analysis',
      'Reduce environmental impact with emissions monitoring'
    ],
    useCases: [
      {
        industry: 'Delivery Services',
        description: 'Analyze delivery routes, driver behavior, and vehicle performance to reduce time-per-delivery, increase stops-per-day, and improve customer satisfaction with more accurate ETAs.'
      },
      {
        industry: 'Service Fleets',
        description: 'Optimize technician dispatching, reduce response times, and increase the number of service calls completed daily through intelligent route planning and performance analytics.'
      },
      {
        industry: 'Passenger Transportation',
        description: 'Improve passenger experience with smoother driving style monitoring, reduce fuel costs with idle time reduction, and optimize routes for maximum comfort and efficiency.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'smartphone',
    title: 'Mobile Fleet Management',
    description: 'Manage your entire fleet on-the-go with our intuitive mobile app, providing real-time access to critical data.',
    fullDescription: 'Our mobile fleet management solution puts the power of our platform in your pocket, allowing you to monitor and manage your fleet from anywhere at any time. With our intuitive mobile app, you have immediate access to real-time vehicle locations, alerts, reports, and control functions.',
    benefits: [
      'Access real-time fleet information from anywhere',
      'Receive instant notifications for critical events',
      'Approve maintenance requests and dispatches on-the-go',
      'View comprehensive dashboards and reports on mobile devices',
      'Maintain operational control even when away from the office'
    ],
    useCases: [
      {
        industry: 'Field Management',
        description: 'Enable supervisors and managers to monitor team locations, adjust assignments, and respond to client needs in real-time while in the field themselves.'
      },
      {
        industry: 'Executive Oversight',
        description: 'Provide company leadership with instant visibility into fleet operations, performance metrics, and critical alerts without requiring them to log into desktop systems.'
      },
      {
        industry: 'Driver Communication',
        description: 'Facilitate seamless communication between drivers and dispatchers with integrated messaging, navigation updates, and document sharing capabilities.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'cog',
    title: 'Maintenance Management',
    description: 'Automated service scheduling, maintenance alerts, and detailed vehicle health reports to prevent costly breakdowns.',
    fullDescription: 'Our maintenance management system helps you implement a proactive approach to vehicle maintenance, reducing downtime and extending vehicle lifespan. By monitoring vehicle diagnostics, tracking service history, and automating maintenance scheduling, we help keep your fleet in optimal condition at all times.',
    benefits: [
      'Reduce vehicle downtime with preventive maintenance',
      'Extend vehicle lifespan with proper service timing',
      'Lower repair costs by addressing issues before they escalate',
      'Maintain warranty compliance with documented service records',
      'Optimize maintenance budgets with predictive cost analyses'
    ],
    useCases: [
      {
        industry: 'Commercial Fleets',
        description: 'Implement automated maintenance scheduling based on mileage, engine hours, and diagnostic trouble codes to minimize downtime and maximize vehicle availability.'
      },
      {
        industry: 'Heavy Equipment Management',
        description: 'Monitor component wear, fluid levels, and operational parameters of specialized equipment to prevent costly breakdowns and extend machinery lifespan.'
      },
      {
        industry: 'Warranty Compliance',
        description: 'Maintain detailed service records with automated documentation to ensure compliance with warranty requirements and simplify warranty claim processes.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2072&auto=format&fit=crop'
  },
];

export const industryItems = [
  {
    icon: 'truck',
    title: 'Logistics',
    description: 'Optimize your fleet operations with real-time tracking and advanced analytics.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop',
    fullDescription: 'Our logistics solutions provide end-to-end visibility across your entire supply chain, enabling you to streamline operations, reduce costs, and improve delivery times. With real-time tracking and AI-powered analytics, you can make data-driven decisions to optimize routes, monitor driver behavior, and ensure on-time deliveries.',
    benefits: [
      'Reduce fuel consumption by up to 30% with optimized routing',
      'Minimize idle time and unauthorized vehicle use',
      'Improve delivery accuracy and customer satisfaction',
      'Enhance driver safety and reduce maintenance costs',
      'Gain comprehensive insights with detailed reporting and analytics'
    ],
    useCases: [
      {
        industry: 'Long-haul Transportation',
        description: 'For cross-country and international shipping, our satellite coverage ensures continuous tracking even in remote areas without cellular service, while providing real-time ETA updates and automated customs documentation.'
      },
      {
        industry: 'Last-mile Delivery',
        description: 'Optimize urban delivery routes with traffic-aware algorithms, provide accurate delivery windows to customers, and capture electronic proof of delivery, all while monitoring driver behavior and vehicle efficiency.'
      },
      {
        industry: 'Cold Chain Logistics',
        description: 'Monitor temperature-sensitive cargo in real-time with specialized sensors integrated into our tracking system, ensuring compliance with regulations and immediate alerts for any threshold violations.'
      }
    ]
  },
  {
    icon: 'school',
    title: 'Education',
    description: 'Ensure student safety with advanced school bus tracking and monitoring.',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=1974&auto=format&fit=crop',
    fullDescription: 'Our education-focused fleet management solutions enhance student transportation safety, efficiency, and reliability. From real-time bus tracking for parents to comprehensive route optimization for school districts, we provide the tools needed to ensure safe and efficient student transport.',
    benefits: [
      'Increase student safety with real-time tracking and monitoring',
      'Reduce transportation costs through route optimization',
      'Provide peace of mind to parents with mobile tracking apps',
      'Improve driver behavior and adherence to safety protocols',
      'Simplify compliance with transportation regulations'
    ],
    useCases: [
      {
        industry: 'K-12 School Districts',
        description: 'Enable parents to track school buses in real-time through a mobile app, receive notifications when buses are approaching, and optimize routes to minimize student time on buses while maximizing efficiency.'
      },
      {
        industry: 'Universities and Colleges',
        description: 'Manage campus shuttle services with accurate arrival predictions, occupancy monitoring, and integration with campus security systems for a safer and more efficient campus transportation experience.'
      },
      {
        industry: 'Special Education Transportation',
        description: 'Provide specialized tracking for special needs transportation, including monitoring of equipment, personalized pickup/dropoff protocols, and detailed reporting for compliance requirements.'
      }
    ]
  },
  {
    icon: 'hospital',
    title: 'Healthcare',
    description: 'Streamline medical transportation and equipment tracking for better patient care.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop',
    fullDescription: 'Our healthcare transportation solutions are designed to meet the unique challenges of medical logistics, equipment tracking, and patient transport. From ambulance fleet management to medical supply chain optimization, we help healthcare providers deliver timely and efficient care.',
    benefits: [
      'Reduce response times for emergency medical services',
      'Track and manage medical equipment and supplies in transit',
      'Optimize non-emergency medical transportation routes',
      'Monitor temperature-sensitive medication and samples',
      'Improve patient experience with accurate ETA notifications'
    ],
    useCases: [
      {
        industry: 'Emergency Medical Services',
        description: 'Enhance dispatch efficiency with AI-powered routing that accounts for traffic and weather conditions, while providing real-time tracking of ambulances and vital equipment for hospital preparedness.'
      },
      {
        industry: 'Medical Supply Chain',
        description: 'Track critical medical supplies, equipment, and pharmaceuticals throughout the supply chain with temperature monitoring, chain of custody verification, and predictive inventory management.'
      },
      {
        industry: 'Patient Transportation',
        description: 'Optimize non-emergency medical transportation with patient-specific needs consideration, appointment scheduling integration, and detailed reporting for insurance and compliance purposes.'
      }
    ]
  },
  {
    icon: 'shield',
    title: 'Security',
    description: 'Enhance security operations with advanced vehicle and personnel tracking.',
    image: 'https://images.unsplash.com/photo-1639322537231-2f206e06af84?q=80&w=1964&auto=format&fit=crop',
    fullDescription: 'Our security-focused solutions provide comprehensive tracking and management for security vehicles, personnel, and assets. With real-time monitoring, geofencing capabilities, and immediate alerting, we help security organizations enhance their operational effectiveness and response capabilities.',
    benefits: [
      'Improve response times to security incidents',
      'Track security personnel and vehicles in real-time',
      'Set up geofence alerts for unauthorized movements',
      'Enhance coordination between security teams',
      'Generate detailed activity reports for post-incident analysis'
    ],
    useCases: [
      {
        industry: 'Private Security Firms',
        description: 'Optimize patrol routes, verify guard tour compliance, and provide instant backup requests with location sharing for enhanced security operations and client reporting.'
      },
      {
        industry: 'Cash-in-Transit Services',
        description: 'Implement advanced route security with real-time tracking, panic button functionality, and remote immobilization capabilities to protect high-value assets in transit.'
      },
      {
        industry: 'Event Security',
        description: 'Coordinate security teams at large events with live personnel tracking, dynamic zone assignment, and integrated communication tools for comprehensive security coverage.'
      }
    ]
  },
  {
    icon: 'plane',
    title: 'Aviation',
    description: 'Optimize ground support equipment and airport vehicle management.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop',
    fullDescription: 'Our aviation solutions focus on ground support equipment (GSE) and airport vehicle management to improve operational efficiency, reduce delays, and enhance safety. With specialized tracking and management tools, we help airports and airlines streamline ground operations.',
    benefits: [
      'Reduce aircraft turnaround times with optimized GSE allocation',
      'Minimize ground vehicle idle time and fuel consumption',
      'Enhance airside safety with speed monitoring and geofencing',
      'Improve maintenance scheduling for ground equipment',
      'Provide comprehensive visibility of all ground operations'
    ],
    useCases: [
      {
        industry: 'Airport Operations',
        description: 'Manage the entire ground vehicle fleet with real-time tracking, zone-based access control, and automated compliance with airside regulations for improved safety and efficiency.'
      },
      {
        industry: 'Ground Handling Companies',
        description: 'Optimize equipment utilization with intelligent dispatching, equipment health monitoring, and performance metrics to reduce turnaround times and operational costs.'
      },
      {
        industry: 'Airline Catering',
        description: 'Ensure timely delivery of catering services with synchronized scheduling, temperature monitoring for food safety, and integrated workflow management for seamless operations.'
      }
    ]
  },
  {
    icon: 'factory',
    title: 'Manufacturing',
    description: 'Enhance production efficiency with comprehensive asset tracking.',
    image: 'https://images.unsplash.com/photo-1621905252472-943afaa20e20?q=80&w=2069&auto=format&fit=crop',
    fullDescription: 'Our manufacturing solutions provide end-to-end visibility of your industrial vehicle fleet, equipment, and material handling assets. From forklifts to delivery trucks, we help manufacturing operations improve efficiency, safety, and resource utilization.',
    benefits: [
      'Optimize internal logistics and material movement',
      'Reduce equipment downtime with predictive maintenance',
      'Improve workplace safety with driver behavior monitoring',
      'Enhance inventory management with accurate tracking',
      'Integrate with manufacturing execution systems for unified operations'
    ],
    useCases: [
      {
        industry: 'Warehouse Operations',
        description: 'Optimize forklift and material handling equipment utilization with indoor positioning, operator performance metrics, and automated safety compliance checking for efficient operations.'
      },
      {
        industry: 'Just-in-Time Manufacturing',
        description: 'Ensure precise timing of component deliveries with synchronized tracking of supplier shipments, yard management, and production line scheduling for minimal inventory costs.'
      },
      {
        industry: 'Heavy Industry',
        description: 'Track specialized industrial vehicles and equipment with rugged hardware solutions that withstand harsh environments, while monitoring safety parameters and operational efficiency.'
      }
    ]
  },
  {
    icon: 'building',
    title: 'Construction',
    description: 'Track and manage construction equipment and vehicles efficiently.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    fullDescription: 'Our construction industry solutions deliver comprehensive tracking and management for heavy equipment, vehicles, and assets across multiple job sites. With specialized features for equipment utilization, maintenance, and security, we help construction companies maximize productivity and reduce costs.',
    benefits: [
      'Increase equipment utilization rates across job sites',
      'Reduce theft and unauthorized use with geofencing',
      'Optimize fuel consumption and maintenance scheduling',
      'Improve project planning with accurate equipment availability data',
      'Enhance billing accuracy for equipment usage'
    ],
    useCases: [
      {
        industry: 'General Contractors',
        description: 'Manage diverse equipment fleets across multiple sites with real-time tracking, hours-of-service monitoring, and automated utilization reporting for optimized resource allocation.'
      },
      {
        industry: 'Equipment Rental Companies',
        description: 'Track rented equipment location and usage with accurate operational hours logging, preventive maintenance scheduling, and theft recovery capabilities for asset protection.'
      },
      {
        industry: 'Infrastructure Projects',
        description: 'Coordinate large-scale operations with comprehensive equipment tracking, operator efficiency metrics, and integration with project management software for streamlined workflows.'
      }
    ]
  },
  {
    icon: 'hammer',
    title: 'Mining',
    description: 'Optimize mining operations with advanced vehicle and equipment tracking.',
    image: 'https://www.mining.com/wp-content/uploads/2023/09/AdobeStock_310088430-1024x728.jpeg',
    fullDescription: 'Our mining solutions are specifically designed for the challenging environments and specialized equipment used in mining operations. With ruggedized hardware and satellite connectivity, we provide continuous tracking and monitoring even in the most remote mining locations.',
    benefits: [
      'Enhance safety with real-time personnel and vehicle tracking',
      'Optimize haul truck routes and loading/unloading cycles',
      'Monitor equipment health in harsh operating conditions',
      'Improve fuel efficiency and reduce maintenance costs',
      'Ensure regulatory compliance with detailed operational logging'
    ],
    useCases: [
      {
        industry: 'Open-pit Mining',
        description: 'Optimize haul truck routes, excavator utilization, and loading efficiency with GPS tracking, load monitoring, and integrated dispatch systems for maximum productivity and minimal cycle times.'
      },
      {
        industry: 'Underground Mining',
        description: 'Track personnel and equipment in underground environments with specialized positioning technology, environmental monitoring, and emergency response coordination for enhanced safety.'
      },
      {
        industry: 'Remote Site Operations',
        description: 'Maintain operational visibility in isolated locations with satellite-based tracking, autonomous vehicle monitoring, and comprehensive fleet management despite limited infrastructure.'
      }
    ]
  },
];

export const solutionFeatures = [
  {
    icon: 'map-pin',
    title: 'Real-time Tracking',
    description: 'Monitor your fleet\'s location with precision GPS technology and satellite connectivity.',
    fullDescription: 'Our real-time tracking solution provides continuous visibility of your entire fleet with second-by-second location updates. Using a combination of GPS, cellular, and satellite technologies, we ensure you always know where your vehicles are, even in the most remote locations or challenging environments.',
    benefits: [
      'Always know the exact location of every vehicle in your fleet',
      'Track vehicles in remote areas with satellite connectivity',
      'Receive accurate ETAs based on real-time conditions',
      'Replay historical routes for analysis and reporting',
      'View all vehicles on a single map interface for comprehensive oversight'
    ],
    useCases: [
      {
        industry: 'Delivery Companies',
        description: 'Provide customers with accurate delivery windows and real-time tracking links, while enabling dispatchers to monitor and optimize routes for maximum efficiency.'
      },
      {
        industry: 'Field Service',
        description: 'Dispatch the closest technician to emergency calls, track time on site, and provide accurate arrival estimates to customers waiting for service.'
      },
      {
        industry: 'Public Transportation',
        description: 'Give passengers real-time bus or shuttle locations through public-facing apps, while maintaining comprehensive fleet visibility for operations managers.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1598886221201-df27fc125f13?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'gauge',
    title: 'Performance Metrics',
    description: 'Comprehensive analytics on fuel usage, driving patterns, and vehicle health.',
    fullDescription: 'Our performance metrics system collects and analyzes data from your vehicles to provide actionable insights into operational efficiency. From fuel consumption and driving behavior to maintenance needs and route optimization, our comprehensive analytics help you identify areas for improvement and make data-driven decisions.',
    benefits: [
      'Reduce fuel costs by identifying inefficient driving patterns',
      'Extend vehicle lifespan with proper usage monitoring',
      'Compare performance across drivers, vehicles, and routes',
      'Identify training needs based on driving behavior analysis',
      'Track key performance indicators with customizable dashboards'
    ],
    useCases: [
      {
        industry: 'Trucking Companies',
        description: 'Analyze long-haul route efficiency, driver performance, and fuel consumption patterns to optimize operations and reduce per-mile costs across the entire fleet.'
      },
      {
        industry: 'Rental Car Companies',
        description: 'Monitor vehicle usage, driving behavior of renters, and vehicle health to optimize maintenance schedules and extend fleet lifespan.'
      },
      {
        industry: 'Municipal Fleets',
        description: 'Track usage patterns, idle time, and fuel efficiency of government vehicles to ensure responsible use of public resources and accountability.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1535320485706-44d43b919500?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: 'bell',
    title: 'Instant Alerts',
    description: 'Receive notifications for critical events, maintenance needs, and security concerns.',
    fullDescription: 'Our alert system keeps you informed of important events in real-time through multiple channels including email, SMS, mobile notifications, and within our platform. With customizable alert parameters, you can set thresholds and conditions that matter most to your operation, ensuring you never miss critical information.',
    benefits: [
      'Respond quickly to emergency situations and security threats',
      'Prevent vehicle breakdowns with timely maintenance alerts',
      'Improve driver safety by identifying risky behaviors immediately',
      'Ensure compliance with company policies through violation notifications',
      'Customize alert parameters and recipients for different event types'
    ],
    useCases: [
      {
        industry: 'Security Transport',
        description: 'Receive immediate notifications for route deviations, unauthorized stops, or security breaches when transporting valuable or sensitive cargo, enabling rapid response.'
      },
      {
        industry: 'Construction Equipment',
        description: 'Get alerts for unauthorized use outside working hours, movement beyond geofenced areas, or when equipment enters or exits designated job sites.'
      },
      {
        industry: 'Temperature-Controlled Transport',
        description: 'Monitor refrigeration units with real-time alerts for temperature fluctuations, ensuring cargo integrity and compliance with health regulations.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1607278967323-74db946fb9dc?q=80&w=2070&auto=format&fit=crop'
  },
];

export const testimonials = [
  {
    quote: 'onSAT\'s technology has transformed logistics across our African operations. Their satellite coverage in remote areas allowed us to track shipments where no other system worked.',
    name: 'Amara Okonkwo',
    position: 'Director of Operations, PanAfrican Logistics',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop'
  },
  {
    quote: 'After implementing onSAT\'s solution, our mining fleet efficiency improved by 35%. Their hardware withstands the harshest conditions in our operations throughout Cameroon.',
    name: 'Emmanuel Nkosi',
    position: 'Fleet Manager, CamMining Corp',
    image: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=2070&auto=format&fit=crop'
  },
  {
    quote: 'The security features have been critical for our business. We recovered four stolen trucks within days of installation, saving us millions in potential losses.',
    name: 'Fatima Diallo',
    position: 'Security Director, TransSahara Freight',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop'
  },
  {
    quote: 'Implementing onSAT\'s fleet management system across our 120+ vehicles has been transformative for our business operations throughout West Africa. The customer service team has been exceptional.',
    name: 'David Okafor',
    position: 'Logistics Director, AfriDeliver',
    image: 'https://images.unsplash.com/photo-1506634064465-7dab4de896ed?q=80&w=1976&auto=format&fit=crop'
  },
  {
    quote: 'onSAT\'s AI-powered analytics helped us identify optimal routes through challenging terrain, reducing fuel consumption by 28% and improving delivery times significantly.',
    name: 'Nala Mbeki',
    position: 'Operations Manager, Cape Town Express',
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=2071&auto=format&fit=crop'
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
    content: '254 Chapman Rd, Ste 208 #22301\nNewark, Delaware 19702\nUnited States of America',
  },
  {
    icon: 'phone',
    title: 'Phone',
    content: '+1 (555) 123-4567',
  },
  {
    icon: 'mail',
    title: 'Email',
    content: 'info@myonsat.com',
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

// Advanced technology features with detailed information for popups
export const advancedFeatures = [
  {
    title: 'Global Satellite Coverage',
    description: 'Stay connected to your fleet anywhere in the world, even in the most remote locations.',
    icon: 'globe',
    fullDescription: 'Our global satellite coverage ensures your fleet remains connected regardless of location, providing continuous monitoring and communication capabilities across continents, oceans, and remote areas without cellular infrastructure.',
    benefits: [
      'Maintain communication with vehicles in remote areas without cellular service',
      'Achieve seamless tracking across borders and international operations',
      'Ensure business continuity even in challenging environments',
      'Eliminate blind spots in your fleet operations',
      'Support for global compliance and regulatory requirements'
    ],
    useCases: [
      {
        industry: 'Cross-Continental Shipping',
        description: 'Track cargo ships and long-haul trucks across oceans and remote highways with continuous satellite connectivity, providing real-time location updates and vital telemetry data.'
      },
      {
        industry: 'Mining Operations',
        description: 'Monitor equipment and vehicles operating in remote mining sites without cellular infrastructure, maintaining operational visibility and enhancing safety measures.'
      },
      {
        industry: 'Emergency Services',
        description: 'Ensure critical emergency response vehicles remain connected during natural disasters when local infrastructure may fail, enabling coordinated disaster relief efforts.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Artificial Intelligence Analytics',
    description: 'Leverage AI-powered insights to optimize routes, reduce fuel consumption, and predict maintenance needs.',
    icon: 'brain',
    fullDescription: 'Our AI analytics engine processes millions of data points from your fleet to uncover insights, patterns, and opportunities for optimization that would be impossible to identify manually, delivering actionable intelligence to drive operational improvements.',
    benefits: [
      'Reduce operational costs through data-driven decision making',
      'Anticipate maintenance issues before they cause breakdowns',
      'Optimize routes for maximum efficiency and reduced emissions',
      'Identify and address driver behavior patterns affecting safety',
      'Continuously improve operations through machine learning algorithms'
    ],
    useCases: [
      {
        industry: 'Logistics Companies',
        description: 'Analyze historical delivery data alongside real-time traffic conditions to dynamically optimize routes, reducing fuel consumption and improving on-time delivery performance.'
      },
      {
        industry: 'Service Fleets',
        description: 'Deploy predictive models to anticipate service demands and optimize technician dispatching, improving response times and customer satisfaction while reducing unnecessary travel.'
      },
      {
        industry: 'Fleet Maintenance',
        description: 'Monitor engine diagnostics, driving conditions, and component wear patterns to predict maintenance needs before they result in costly breakdowns and service interruptions.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop'
  },
  {
    title: 'Real-time Security Monitoring',
    description: 'Protect your assets with advanced theft prevention, remote immobilization, and instant security alerts.',
    icon: 'shield',
    fullDescription: 'Our comprehensive security monitoring system provides round-the-clock protection for your fleet assets, combining real-time alerts, geofencing capabilities, and remote control features to prevent theft and unauthorized use.',
    benefits: [
      'Reduce vehicle theft and unauthorized use incidents',
      'Quickly recover stolen vehicles with precise tracking',
      'Prevent cargo theft with advanced security alerts',
      'Enforce operational boundaries with geofencing',
      'Maintain security compliance with detailed access logs'
    ],
    useCases: [
      {
        industry: 'High-Value Cargo Transport',
        description: 'Monitor valuable shipments with continuous tracking and instant alerts for any unauthorized access, route deviation, or security breach, enabling immediate response.'
      },
      {
        industry: 'Equipment Rental',
        description: 'Protect rental fleet assets with geofencing, after-hours movement detection, and remote immobilization capabilities to prevent theft and unauthorized use.'
      },
      {
        industry: 'Cash-in-Transit',
        description: 'Implement multi-layered security monitoring for armored vehicles, including tamper detection, panic buttons, and automated response procedures for enhanced protection.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1780&auto=format&fit=crop'
  },
  {
    title: 'Comprehensive Reporting',
    description: 'Access detailed analytics on fleet performance, driver behavior, and maintenance records.',
    icon: 'bar-chart',
    fullDescription: 'Our reporting platform transforms complex fleet data into clear, actionable insights through customizable dashboards, automated reports, and interactive visualizations that help you understand your operations at both high-level and granular detail.',
    benefits: [
      'Make informed decisions with data-driven insights',
      'Identify trends and opportunities for operational improvement',
      'Simplify compliance with automated regulatory reporting',
      'Track performance metrics against business objectives',
      'Share customized reports with stakeholders at all levels'
    ],
    useCases: [
      {
        industry: 'Fleet Management',
        description: 'Generate comprehensive fleet performance reports that break down fuel efficiency, maintenance costs, utilization rates, and driver performance metrics for optimized resource allocation.'
      },
      {
        industry: 'Environmental Compliance',
        description: 'Track and report carbon emissions and environmental impact metrics with detailed breakdowns by vehicle, route, and time period to support sustainability initiatives.'
      },
      {
        industry: 'Operations Management',
        description: 'Create executive dashboards that visualize key performance indicators across multiple fleet dimensions, enabling quick identification of operational strengths and weaknesses.'
      }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  }
];



export const caseStudies = [
  {
    id: 'global-logistics-fleet',
    title: 'Global Logistics Fleet Optimization',
    client: 'TransGlobal Logistics',
    industry: 'Logistics & Transportation',
    logoImage: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=1974&auto=format&fit=crop',
    featuredImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
    summary: 'How TransGlobal Logistics optimized their 2,500-vehicle fleet across 6 continents with onSAT\'s satellite tracking and AI analytics.',
    challenge: 'TransGlobal Logistics manages a diverse fleet of 2,500 vehicles across 6 continents. They struggled with visibility gaps in remote areas, fuel wastage, maintenance delays, and security concerns that were costing them millions annually.',
    solution: 'onSAT implemented a comprehensive fleet management solution featuring satellite tracking for global coverage, AI-powered route optimization, predictive maintenance scheduling, and advanced security monitoring.',
    results: [
      '32% reduction in fuel consumption through optimized routes and driving behavior analysis',
      '78% decrease in vehicle theft incidents with enhanced security features',
      '43% improvement in on-time delivery performance',
      '2.8 million USD annual savings in operational costs',
      'Near-elimination of visibility gaps, even in the most remote regions'
    ],
    testimonial: {
      quote: "onSAT's global satellite coverage was a game-changer for our operations. For the first time, we have true visibility of our entire fleet, regardless of location, and the predictive maintenance features have dramatically reduced our downtime.",
      author: "Maria Rodriguez",
      title: "Chief Operations Officer, TransGlobal Logistics"
    },
    solutionDetails: [
      { 
        title: 'Satellite Tracking Implementation', 
        description: 'Installed tamper-resistant GPS devices with satellite connectivity on all 2,500 vehicles, ensuring continuous tracking regardless of cellular coverage.' 
      },
      { 
        title: 'AI-Powered Route Optimization', 
        description: 'Deployed machine learning algorithms that analyze historical traffic patterns, weather conditions, and delivery time windows to generate optimal routes.' 
      },
      { 
        title: 'Predictive Maintenance System', 
        description: 'Implemented IoT sensors and diagnostic monitoring that predict maintenance needs before failures occur, scheduling service during natural downtime periods.' 
      },
      { 
        title: 'Security Protocols', 
        description: 'Activated geofencing, remote immobilization capabilities, and real-time security alerts to prevent theft and unauthorized use.' 
      }
    ]
  },
  {
    id: 'mining-fleet-safety',
    title: 'Mining Fleet Safety Transformation',
    client: 'African Mineral Resources',
    industry: 'Mining',
    logoImage: 'https://images.unsplash.com/photo-1618677831708-0e7fda3148b8?q=80&w=2074&auto=format&fit=crop',
    featuredImage: 'https://images.unsplash.com/photo-1602618135005-165bc6b7e847?q=80&w=2070&auto=format&fit=crop',
    summary: 'How African Mineral Resources improved safety metrics by 89% and reduced operational costs by 21% with onSAT\'s remote tracking solutions.',
    challenge: 'African Mineral Resources operates mining vehicles in harsh, remote environments across four countries. They faced significant safety incidents, vehicle damage due to harsh terrain, inadequate visibility in remote areas, and high maintenance costs for specialized equipment.',
    solution: 'onSAT deployed ruggedized tracking devices with satellite connectivity, specialized sensors for mining equipment monitoring, AI-driven driver behavior analysis, and preventive maintenance systems designed for heavy-duty vehicles.',
    results: [
      '89% reduction in safety incidents through driver monitoring and coaching',
      '21% decrease in operational costs despite extreme environments',
      '67% improvement in equipment lifespan through advanced maintenance scheduling',
      'Complete visibility across all mining sites, including those in deep quarries',
      'Enhanced compliance with mining safety regulations through automated reporting'
    ],
    testimonial: {
      quote: "The safety improvements alone justified our investment in onSAT's solution. The ability to monitor driver behavior in real-time and provide targeted coaching has transformed our safety culture. Additionally, the maintenance predictions have saved us millions by preventing catastrophic equipment failures.",
      author: "Dr. Kwame Nkrumah",
      title: "Director of Operations, African Mineral Resources"
    },
    solutionDetails: [
      { 
        title: 'Ruggedized Hardware Installation', 
        description: 'Deployed specialized tracking devices designed to withstand extreme dust, vibration, temperature fluctuations, and other harsh mining conditions.' 
      },
      { 
        title: 'Driver Safety Monitoring', 
        description: 'Implemented AI systems that detect unsafe driving patterns in real-time, providing immediate operator feedback and detailed coaching reports.' 
      },
      { 
        title: 'Equipment-Specific Diagnostics', 
        description: 'Integrated with mining equipment diagnostic systems to monitor specialized components and predict maintenance needs for complex machinery.' 
      },
      { 
        title: 'Satellite Communication Network', 
        description: 'Established reliable tracking and communication in deep quarries and remote locations through a comprehensive satellite connectivity solution.' 
      }
    ]
  },
  {
    id: 'city-transit-optimization',
    title: 'Smart City Transit Optimization',
    client: 'MetroTransit Authority',
    industry: 'Public Transportation',
    logoImage: 'https://images.unsplash.com/photo-1551361415-69c87624334f?q=80&w=2070&auto=format&fit=crop',
    featuredImage: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=2070&auto=format&fit=crop',
    summary: 'How MetroTransit Authority improved on-time performance by 56% and passenger satisfaction by 78% with onSAT\'s transit management system.',
    challenge: 'MetroTransit Authority operates 1,200 buses and 300 light rail vehicles in a major metropolitan area. They struggled with unpredictable traffic patterns causing schedule adherence issues, poor passenger communication during delays, and inefficient maintenance scheduling that reduced fleet availability.',
    solution: 'onSAT implemented a comprehensive transit management system featuring real-time GPS tracking, AI-driven schedule optimization, passenger information systems integration, and a predictive maintenance platform designed specifically for transit fleets.',
    results: [
      '56% improvement in on-time performance across all routes',
      '78% increase in passenger satisfaction ratings',
      '23% reduction in maintenance costs through optimized scheduling',
      '34% decrease in fuel consumption through improved route efficiency',
      'Real-time passenger updates reduced perceived wait times by 31%'
    ],
    testimonial: {
      quote: "The integration of onSAT's system with our passenger information displays has completely transformed how our riders experience public transit. Not only are our vehicles running more efficiently and on-time, but passengers now have accurate, real-time information that makes their journey predictable and stress-free.",
      author: "Jennifer Park",
      title: "Transit Operations Director, MetroTransit Authority"
    },
    solutionDetails: [
      { 
        title: 'Real-Time Fleet Monitoring', 
        description: 'Deployed GPS tracking with traffic pattern analysis to provide minute-by-minute location updates and schedule projections.' 
      },
      { 
        title: 'Dynamic Schedule Adjustment', 
        description: 'Implemented AI algorithms that automatically adjust schedules based on real-time conditions, optimizing headways between vehicles.' 
      },
      { 
        title: 'Passenger Information Integration', 
        description: 'Connected the tracking system with digital displays at stops and in-app notifications to provide real-time arrival predictions to passengers.' 
      },
      { 
        title: 'Transit-Specific Maintenance Platform', 
        description: 'Customized preventive maintenance schedules based on route conditions, passenger loads, and vehicle-specific diagnostics to maximize fleet availability.' 
      }
    ]
  },
  {
    id: 'emergency-response-fleet',
    title: 'Emergency Response Fleet Management',
    client: 'National Emergency Services',
    industry: 'Emergency Services',
    logoImage: 'https://images.unsplash.com/photo-1594144537758-5e05c17c0db0?q=80&w=2070&auto=format&fit=crop',
    featuredImage: 'https://images.unsplash.com/photo-1569764823673-5e90c8db7c78?q=80&w=2070&auto=format&fit=crop',
    summary: 'How National Emergency Services reduced response times by 41% and improved resource allocation with onSAT\'s emergency services solution.',
    challenge: 'National Emergency Services manages ambulances, fire trucks, and other emergency vehicles across an entire country. They faced critical challenges with response time optimization, resource allocation during major incidents, vehicle readiness issues, and coordination between different emergency service branches.',
    solution: 'onSAT deployed a specialized emergency services management platform with real-time tracking, intelligent dispatch assistance, emergency vehicle maintenance prediction, and inter-agency coordination features.',
    results: [
      '41% reduction in average emergency response times nationwide',
      '62% improvement in resource allocation efficiency during major incidents',
      '94% vehicle readiness rate, up from 76% before implementation',
      'Seamless coordination between police, fire, and medical services',
      '28% reduction in operational costs despite increased service levels'
    ],
    testimonial: {
      quote: "In emergency services, every second counts. onSAT's solution has given our dispatchers unprecedented visibility into vehicle locations and status, allowing us to send the right resources to emergencies faster than ever before. The system has literally helped us save lives.",
      author: "Commander Sarah Johnson",
      title: "National Operations Coordinator, National Emergency Services"
    },
    solutionDetails: [
      { 
        title: 'Emergency Dispatch Optimization', 
        description: 'Implemented AI-powered dispatch recommendations that identify the optimal vehicle for each emergency based on location, capabilities, and current status.' 
      },
      { 
        title: 'Incident Command Support', 
        description: 'Deployed a real-time command view that shows all resources during major incidents, enabling efficient allocation and coordination of emergency vehicles.' 
      },
      { 
        title: 'Critical Maintenance Alerting', 
        description: 'Created specialized maintenance monitoring that prioritizes systems critical for emergency response, ensuring vehicle readiness for life-saving missions.' 
      },
      { 
        title: 'Inter-Agency Coordination Platform', 
        description: 'Developed secure information sharing capabilities that allow different emergency service branches to view and coordinate with each other\'s resources.' 
      }
    ]
  }
];

export const footerLinks = {
  solutions: [
    { name: 'Satellite Tracking', href: '/services#satellite' },
    { name: 'AI Analytics', href: '/solutions#ai' },
    { name: 'Fleet Security', href: '/services#security' },
    { name: 'Maintenance Management', href: '/services#maintenance' },
    { name: 'Driver Safety', href: '/services#driver' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Careers', href: '/about#careers' },
    { name: 'Press', href: '/about#press' },
    { name: 'Blog', href: '/about#blog' },
    { name: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'GDPR Compliance', href: '/gdpr' },
    { name: 'Security', href: '/security' },
  ],
};
