import { FaRobot, FaBolt, FaCog, FaTools } from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface Service {
  slug: string;
  icon: IconType;
  title: string;
  summary: string;
  description: string;
  features: string[];
  detailedFeatures: {
    title: string;
    description: string;
    items: string[];
  }[];
  benefits: string[];
  technologies: string[];
  processSteps?: {
    title: string;
    description: string;
  }[];
  stats?: {
    label: string;
    value: string;
  }[];
}

export const services: Service[] = [
  {
    slug: 'automation-controls',
    icon: FaRobot,
    title: 'Automation & Controls',
    summary: 'Comprehensive automation solutions including PLC and robot programming, man-machine interfaces, process control, and SCADA systems.',
    description: 'Our automation and controls services deliver cutting-edge solutions that transform industrial operations. With over 30 years of experience, we design, program, and implement complete automation systems that increase efficiency, reduce costs, and improve product quality.',
    features: [
      'PLC Programming',
      'Robot Programming',
      'Man-Machine Interfaces',
      'Process Control Systems',
      'SCADA Integration'
    ],
    detailedFeatures: [
      {
        title: 'PLC Programming',
        description: 'Expert programming for all major PLC platforms including Allen-Bradley, Siemens, Mitsubishi, and more.',
        items: [
          'Ladder logic, structured text, and function block programming',
          'Motion control and servo integration',
          'Safety system programming (Safety PLC)',
          'Legacy system upgrades and migrations',
          'Remote monitoring and diagnostics'
        ]
      },
      {
        title: 'Robot Programming & Integration',
        description: 'Complete robotic solutions from concept to commissioning.',
        items: [
          'Industrial robot programming (FANUC, ABB, KUKA, Universal Robots)',
          'End-of-arm tooling design and integration',
          'Vision-guided robotics',
          'Collaborative robot (cobot) implementation',
          'Robot simulation and offline programming'
        ]
      },
      {
        title: 'HMI & SCADA Systems',
        description: 'Intuitive human-machine interfaces for effective process monitoring and control.',
        items: [
          'Custom HMI development (FactoryTalk View, WinCC, Ignition)',
          'Real-time data visualization and trending',
          'Alarm management and notification systems',
          'Recipe and batch management',
          'Remote access and mobile HMI solutions'
        ]
      },
      {
        title: 'Process Control',
        description: 'Advanced control strategies for optimal process performance.',
        items: [
          'PID loop tuning and optimization',
          'Advanced process control (APC)',
          'Batch and recipe management',
          'Regulatory and sequential control',
          'Process optimization and energy management'
        ]
      }
    ],
    benefits: [
      'Increased production throughput and efficiency',
      'Reduced labor costs and human error',
      'Improved product quality and consistency',
      'Real-time monitoring and data collection',
      'Enhanced safety and compliance',
      'Reduced downtime and maintenance costs',
      'Scalable solutions that grow with your business'
    ],
    technologies: [
      'Allen-Bradley ControlLogix, CompactLogix, Micro800',
      'Siemens S7-1200/1500, TIA Portal',
      'FANUC, ABB, KUKA, Universal Robots',
      'Rockwell FactoryTalk View, Ignition SCADA',
      'Cognex and Keyence vision systems',
      'Ethernet/IP, Profinet, Modbus communication'
    ],
    processSteps: [
      {
        title: '1. Requirements Analysis',
        description: 'We work closely with your team to understand your process, goals, and constraints.'
      },
      {
        title: '2. System Design',
        description: 'Our engineers develop a comprehensive automation architecture tailored to your needs.'
      },
      {
        title: '3. Programming & Development',
        description: 'We write robust, well-documented code following industry best practices.'
      },
      {
        title: '4. Factory Testing',
        description: 'Rigorous testing ensures your system performs flawlessly before installation.'
      },
      {
        title: '5. Installation & Commissioning',
        description: 'Our team manages the complete installation and startup process.'
      },
      {
        title: '6. Training & Support',
        description: 'Comprehensive training and ongoing support ensure long-term success.'
      }
    ],
    stats: [
      { label: 'Average Efficiency Gain', value: '35%' },
      { label: 'Systems Deployed', value: '500+' },
      { label: 'Industries Served', value: '15+' },
      { label: 'Uptime Achievement', value: '99.5%' }
    ]
  },
  {
    slug: 'electrical-services',
    icon: FaBolt,
    title: 'Electrical Services',
    summary: 'Expert electrical design and installation for automated machinery, ensuring reliable and efficient power distribution.',
    description: 'Our electrical services encompass the complete lifecycle of industrial electrical systems. From initial design through installation and ongoing maintenance, we deliver safe, reliable, and code-compliant electrical solutions.',
    features: [
      'Electrical Design',
      'Machinery Wiring',
      'Control Panel Design',
      'Power Distribution',
      'System Integration'
    ],
    detailedFeatures: [
      {
        title: 'Electrical Design & Engineering',
        description: 'Comprehensive electrical design services using the latest CAD tools and industry standards.',
        items: [
          'Single-line and three-line electrical diagrams',
          'Control circuit design and schematics',
          'Power distribution and load calculations',
          'Motor control and VFD integration',
          'Electrical safety and arc flash analysis',
          'AutoCAD Electrical and EPLAN design'
        ]
      },
      {
        title: 'Control Panel Fabrication',
        description: 'Custom-built control panels designed and fabricated to meet your exact specifications.',
        items: [
          'UL508A listed panel fabrication',
          'NEMA and IP-rated enclosures',
          'Component selection and procurement',
          'Wire harness and cable assembly',
          'Professional labeling and documentation',
          'Factory acceptance testing (FAT)'
        ]
      },
      {
        title: 'Installation & Field Wiring',
        description: 'Professional installation services ensuring code compliance and optimal performance.',
        items: [
          'Machine and equipment wiring',
          'Cable tray and conduit installation',
          'Motor and drive connections',
          'Instrumentation and sensor wiring',
          'Network and communication cabling',
          'Grounding and bonding systems'
        ]
      },
      {
        title: 'Maintenance & Troubleshooting',
        description: 'Keep your electrical systems running at peak performance.',
        items: [
          'Preventive maintenance programs',
          'Electrical troubleshooting and repair',
          'Infrared thermography inspections',
          'Power quality analysis',
          'Emergency response and support',
          'System upgrades and retrofits'
        ]
      }
    ],
    benefits: [
      'Safe, code-compliant electrical installations',
      'Reduced downtime through proper design',
      'Energy-efficient power distribution',
      'Professional documentation for easy maintenance',
      'ECRA/ESA licensed and insured',
      'Comprehensive testing and validation',
      'Long-term reliability and durability'
    ],
    technologies: [
      'Allen-Bradley, Siemens, Schneider Electric components',
      'ABB, Danfoss, Yaskawa variable frequency drives',
      'Wago, Phoenix Contact terminal blocks',
      'Panduit, Thomas & Betts wire management',
      'AutoCAD Electrical, EPLAN Electric P8',
      'Fluke, Megger test equipment'
    ],
    stats: [
      { label: 'Panels Fabricated', value: '1000+' },
      { label: 'Safety Record', value: '100%' },
      { label: 'Code Compliance', value: '100%' },
      { label: 'Client Satisfaction', value: '98%' }
    ]
  },
  {
    slug: 'mechanical-services',
    icon: FaCog,
    title: 'Mechanical Services',
    summary: 'Precision mechanical design and fabrication for automated machinery, built to withstand industrial demands.',
    description: 'Our mechanical services combine engineering expertise with precision fabrication to deliver robust, reliable mechanical systems. From concept design through final assembly, we provide complete mechanical solutions.',
    features: [
      'Mechanical Design',
      'CAD Engineering',
      'Custom Fabrication',
      'Machine Assembly',
      'System Optimization'
    ],
    detailedFeatures: [
      {
        title: 'Mechanical Design & CAD',
        description: '3D modeling and detailed engineering for custom machinery and automation systems.',
        items: [
          'SolidWorks 3D modeling and assemblies',
          'Finite element analysis (FEA)',
          'Tolerance stack-up analysis',
          'Motion simulation and kinematics',
          'Detailed manufacturing drawings',
          'Bill of materials (BOM) generation'
        ]
      },
      {
        title: 'Custom Fabrication',
        description: 'In-house fabrication capabilities for rapid prototyping and production.',
        items: [
          'CNC machining (mill, lathe, router)',
          'Welding and metal fabrication',
          'Sheet metal forming and bending',
          'Precision drilling and tapping',
          'Surface finishing and painting',
          'Quality inspection and verification'
        ]
      },
      {
        title: 'Machine Assembly & Integration',
        description: 'Complete mechanical assembly and system integration services.',
        items: [
          'Mechanical sub-assembly construction',
          'Pneumatic and hydraulic system installation',
          'Conveyor and material handling systems',
          'Precision alignment and leveling',
          'Guard and safety barrier installation',
          'Mechanical testing and validation'
        ]
      },
      {
        title: 'Modifications & Upgrades',
        description: 'Enhance existing equipment with mechanical improvements.',
        items: [
          'Retrofit and modernization projects',
          'Capacity and throughput upgrades',
          'Safety guard and barrier improvements',
          'Ergonomic enhancements',
          'Wear component replacement programs',
          'Performance optimization'
        ]
      }
    ],
    benefits: [
      'Robust designs built for industrial environments',
      'Reduced lead times with in-house fabrication',
      'Precision machining for tight tolerances',
      'Cost-effective custom solutions',
      'Rapid prototyping and iteration',
      'Quality craftsmanship and attention to detail',
      'Long service life and durability'
    ],
    technologies: [
      'SolidWorks CAD software',
      'Haas CNC machining centers',
      'Miller and Lincoln welding equipment',
      'SMC and Festo pneumatic components',
      'Parker and Eaton hydraulic systems',
      'Mitutoyo and Starrett precision measurement'
    ],
    stats: [
      { label: 'Custom Machines Built', value: '300+' },
      { label: 'Design Accuracy', value: '99.8%' },
      { label: 'Fabrication Precision', value: '±0.001"' },
      { label: 'On-Time Delivery', value: '96%' }
    ]
  },
  {
    slug: 'integration-installation',
    icon: FaTools,
    title: 'Integration & Installation',
    summary: 'Complete system integration and on-site installation services to ensure seamless deployment of automated solutions.',
    description: 'Our integration and installation services bring all the pieces together. We manage the complete process from system integration through final commissioning, ensuring your automation system performs exactly as designed.',
    features: [
      'System Integration',
      'On-Site Installation',
      'Commissioning',
      'Testing & Validation',
      'Training & Support'
    ],
    detailedFeatures: [
      {
        title: 'System Integration',
        description: 'Seamlessly integrate multiple systems and vendors into a cohesive solution.',
        items: [
          'Multi-vendor system integration',
          'MES and ERP connectivity',
          'Database integration (SQL Server, MySQL)',
          'OPC UA and MQTT communication',
          'IoT and cloud connectivity',
          'Legacy system integration'
        ]
      },
      {
        title: 'On-Site Installation',
        description: 'Professional installation services ensuring proper setup and configuration.',
        items: [
          'Equipment rigging and positioning',
          'Mechanical installation and alignment',
          'Electrical installation and termination',
          'Pneumatic and hydraulic connections',
          'Network infrastructure setup',
          'Safety system verification'
        ]
      },
      {
        title: 'Commissioning & Startup',
        description: 'Systematic approach to bringing your system online safely and efficiently.',
        items: [
          'Pre-startup safety verification',
          'Individual device commissioning',
          'Functional testing and validation',
          'Performance optimization and tuning',
          'Production trial runs',
          'Documentation and as-built drawings'
        ]
      },
      {
        title: 'Training & Support',
        description: 'Comprehensive training programs and ongoing support services.',
        items: [
          'Operator training and certification',
          'Maintenance personnel training',
          'HMI and system navigation',
          'Troubleshooting procedures',
          'Documentation and manuals',
          '24/7 emergency support available'
        ]
      }
    ],
    benefits: [
      'Single point of contact for complete project',
      'Reduced integration risks and delays',
      'Faster commissioning and startup',
      'Comprehensive testing and validation',
      'Trained operators and maintenance staff',
      'Detailed documentation for future reference',
      'Ongoing support and service'
    ],
    technologies: [
      'Kepware industrial connectivity',
      'Ignition SCADA platform',
      'Microsoft SQL Server databases',
      'Cisco and Allen-Bradley networking',
      'TeamViewer and VPN remote access',
      'Project management tools (MS Project, Jira)'
    ],
    processSteps: [
      {
        title: '1. Site Survey & Planning',
        description: 'Detailed assessment of site conditions and installation requirements.'
      },
      {
        title: '2. Pre-Installation Preparation',
        description: 'Coordinate utilities, permits, and logistics for smooth installation.'
      },
      {
        title: '3. Installation & Integration',
        description: 'Execute the installation plan with experienced technicians.'
      },
      {
        title: '4. Testing & Commissioning',
        description: 'Comprehensive testing to verify all functions operate correctly.'
      },
      {
        title: '5. Training & Documentation',
        description: 'Train your team and deliver complete system documentation.'
      },
      {
        title: '6. Ongoing Support',
        description: 'Provide continued support and maintenance services as needed.'
      }
    ],
    stats: [
      { label: 'Projects Installed', value: '500+' },
      { label: 'On-Time Completion', value: '94%' },
      { label: 'Safety Incidents', value: '0' },
      { label: 'Customer Retention', value: '92%' }
    ]
  }
];
