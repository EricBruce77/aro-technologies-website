import { FaDraftingCompass, FaCode, FaTools, FaClipboardCheck } from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface Capability {
  slug: string;
  icon: IconType;
  title: string;
  summary: string;
  description: string;
  details: string[];
  expandedDetails: {
    title: string;
    description: string;
    items: string[];
  }[];
  benefits: string[];
  tools: string[];
  processOverview?: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export const capabilities: Capability[] = [
  {
    slug: 'design-cad',
    icon: FaDraftingCompass,
    title: 'Design & CAD',
    summary: 'Professional technical drawings and comprehensive design documentation using advanced CAD software.',
    description: 'Our design and CAD services provide the foundation for successful automation projects. Using industry-leading software tools, our engineers create detailed electrical and mechanical designs that ensure accurate manufacturing, efficient installation, and reliable operation.',
    details: [
      'Electrical & Mechanical Design',
      '3D Modeling & Simulation',
      'Technical Documentation',
      'Design Optimization'
    ],
    expandedDetails: [
      {
        title: 'Electrical Design',
        description: 'Comprehensive electrical engineering and schematic design services.',
        items: [
          'Single-line and three-line power distribution diagrams',
          'Control circuit schematics and wiring diagrams',
          'Panel layout drawings and 3D models',
          'Cable and wire schedules',
          'I/O lists and device specifications',
          'Loop diagrams and P&IDs',
          'As-built documentation',
          'AutoCAD Electrical and EPLAN design'
        ]
      },
      {
        title: 'Mechanical Design',
        description: '3D mechanical design and detailed manufacturing drawings.',
        items: [
          'SolidWorks 3D part and assembly modeling',
          'Parametric design for easy modifications',
          'Detailed manufacturing drawings with GD&T',
          'Bill of materials (BOM) generation',
          'Assembly instructions and procedures',
          'Finite element analysis (FEA) for structural validation',
          'Motion studies and interference checking',
          'Rendering and visualization for proposals'
        ]
      },
      {
        title: 'System Architecture',
        description: 'High-level system design and architecture planning.',
        items: [
          'Control system architecture diagrams',
          'Network topology and communication design',
          'Safety system architecture (SIL rated)',
          'Redundancy and failover strategies',
          'Human-machine interface design',
          'Data flow and information architecture',
          'System integration planning',
          'Cybersecurity considerations'
        ]
      },
      {
        title: 'Documentation & Standards',
        description: 'Comprehensive technical documentation following industry standards.',
        items: [
          'IEEE, NFPA, UL, and CSA standards compliance',
          'Document management and revision control',
          'Operation and maintenance manuals',
          'Training materials and procedures',
          'Spare parts lists and suppliers',
          'Design validation and verification reports',
          'Installation and commissioning procedures',
          'Warranty and support documentation'
        ]
      }
    ],
    benefits: [
      'Accurate designs reduce manufacturing errors',
      'Comprehensive documentation simplifies installation',
      'Standards compliance ensures safety and reliability',
      '3D visualization catches interferences early',
      'Reusable design libraries speed up future projects',
      'Professional drawings improve communication',
      'Version control prevents costly mistakes'
    ],
    tools: [
      'AutoCAD Electrical 2024',
      'EPLAN Electric P8',
      'SolidWorks 2024',
      'AutoCAD Mechanical',
      'Microsoft Visio',
      'Adobe Acrobat Pro',
      'Bluebeam Revu',
      'Vault PDM for document management'
    ],
    processOverview: 'Our design process begins with a thorough requirements analysis and conceptual design phase. We then develop detailed designs using advanced CAD tools, conduct design reviews with stakeholders, and iterate based on feedback. All designs undergo peer review and validation before release for manufacturing or installation.',
    stats: [
      { label: 'Design Projects Completed', value: '800+' },
      { label: 'Drawing Accuracy', value: '99.5%' },
      { label: 'Design Revisions Saved', value: '3-5 per project' },
      { label: 'Client Approval Rate', value: '97%' }
    ]
  },
  {
    slug: 'programming-integration',
    icon: FaCode,
    title: 'Programming & Integration',
    summary: 'Expert software development and system integration to bring your automation systems to life.',
    description: 'Our programming and integration capabilities transform hardware into intelligent, productive automation systems. We develop robust, maintainable code and integrate diverse systems into cohesive solutions that deliver measurable results.',
    details: [
      'PLC Programming (Allen-Bradley, Siemens)',
      'HMI/SCADA Development',
      'Robot Programming',
      'System Integration'
    ],
    expandedDetails: [
      {
        title: 'PLC Programming',
        description: 'Expert programming for all major programmable logic controller platforms.',
        items: [
          'Allen-Bradley: ControlLogix, CompactLogix, Micro800 series',
          'Siemens: S7-1200/1500, TIA Portal programming',
          'Mitsubishi, Omron, Schneider Electric PLCs',
          'Ladder logic, structured text, function block, sequential function chart',
          'Motion control and servo programming',
          'Safety PLC programming (Safety-rated PLCs)',
          'PID loop control and tuning',
          'Recipe and batch control programming',
          'Ethernet/IP, Profinet, Modbus communication',
          'OPC UA server/client programming'
        ]
      },
      {
        title: 'HMI & SCADA Development',
        description: 'User-friendly interfaces for process monitoring and control.',
        items: [
          'Rockwell FactoryTalk View SE/ME',
          'Siemens WinCC and TIA Portal HMI',
          'Ignition by Inductive Automation',
          'Wonderware System Platform',
          'Custom graphics and animations',
          'Real-time trending and historical data',
          'Alarm management and notification',
          'Recipe and batch management screens',
          'User management and access control',
          'Mobile and responsive web HMI',
          'Remote access and VPN setup'
        ]
      },
      {
        title: 'Robot Programming',
        description: 'Industrial and collaborative robot programming services.',
        items: [
          'FANUC R-30iB and R-30iA controllers',
          'ABB IRC5 and OmniCore controllers',
          'KUKA KRC4 programming',
          'Universal Robots UR+ programming',
          'Vision-guided robotics (Cognex, Keyence)',
          'Material handling and palletizing',
          'Welding, assembly, and inspection',
          'Collaborative robot (cobot) programming',
          'Safety zone configuration',
          'End-of-arm tooling (EOAT) integration',
          'Robot simulation (RobotStudio, RoboGuide)'
        ]
      },
      {
        title: 'System Integration',
        description: 'Connecting diverse systems into unified solutions.',
        items: [
          'MES and ERP integration (SAP, Oracle)',
          'Database connectivity (SQL Server, MySQL, PostgreSQL)',
          'OPC UA and OPC DA servers/clients',
          'MQTT and RESTful API integration',
          'Modbus TCP/IP and serial communication',
          'Ethernet/IP and Profinet configuration',
          'Barcode and RFID integration',
          'Vision system integration',
          'Weighing and measuring system integration',
          'Third-party software integration',
          'Cloud connectivity (AWS, Azure)'
        ]
      }
    ],
    benefits: [
      'Reliable, well-documented code',
      'Reduced commissioning time',
      'Easy troubleshooting and maintenance',
      'Seamless system integration',
      'Scalable architecture for future growth',
      'Industry best practices and standards',
      'Version control and backup strategies'
    ],
    tools: [
      'Rockwell Studio 5000 and FactoryTalk',
      'Siemens TIA Portal',
      'Ignition SCADA platform',
      'FANUC RoboGuide, ABB RobotStudio',
      'Cognex VisionPro and In-Sight Explorer',
      'Kepware industrial connectivity',
      'Git version control',
      'Visual Studio and VS Code'
    ],
    processOverview: 'Our programming methodology emphasizes modular, reusable code with comprehensive commenting and documentation. We follow structured development processes with peer code reviews, simulation testing, and rigorous factory acceptance testing (FAT) before deployment.',
    stats: [
      { label: 'Lines of Code Written', value: '1M+' },
      { label: 'Control Systems Programmed', value: '500+' },
      { label: 'Robots Programmed', value: '200+' },
      { label: 'Code Reusability', value: '40%' }
    ]
  },
  {
    slug: 'construction-fabrication',
    icon: FaTools,
    title: 'Construction & Fabrication',
    summary: 'In-house fabrication and construction capabilities for custom machinery and control panels.',
    description: 'Our construction and fabrication capabilities enable us to deliver complete turnkey solutions. From precision machining to control panel assembly, we have the tools and expertise to bring designs to life with quality craftsmanship.',
    details: [
      'Control Panel Fabrication',
      'Custom Machinery Build',
      'Precision Fabrication',
      'Quality Assurance'
    ],
    expandedDetails: [
      {
        title: 'Control Panel Fabrication',
        description: 'Professional control panel design and assembly services.',
        items: [
          'UL508A listed panel shop',
          'NEMA 12, NEMA 4, NEMA 4X enclosures',
          'Stainless steel and painted steel panels',
          'Component layout and mounting',
          'Wire harness fabrication and routing',
          'Terminal block and connector installation',
          'Professional labeling (Brady, Panduit)',
          'DIN rail and backplane mounting',
          'Cooling and ventilation (fans, AC units)',
          'Ground and bonding per code',
          'Factory acceptance testing (FAT)',
          'Detailed panel documentation'
        ]
      },
      {
        title: 'Machining & Fabrication',
        description: 'Precision machining and metal fabrication capabilities.',
        items: [
          'CNC milling and turning',
          'Manual milling and lathe work',
          'Precision drilling and tapping',
          'Sheet metal cutting and forming',
          'Press brake bending',
          'MIG and TIG welding',
          'Aluminum and steel fabrication',
          'Surface finishing (painting, powder coating)',
          'Tolerance machining to ±0.001"',
          'Quality inspection and CMM',
          'Prototype and production runs',
          'Supplier management and outsourcing'
        ]
      },
      {
        title: 'Assembly & Integration',
        description: 'Complete mechanical and electrical assembly services.',
        items: [
          'Sub-assembly construction',
          'Final machine assembly',
          'Pneumatic system plumbing',
          'Hydraulic system installation',
          'Conveyor and material handling assembly',
          'Guard and safety barrier installation',
          'Cable tray and conduit installation',
          'Equipment mounting and leveling',
          'Alignment and calibration',
          'Leak testing and pressure testing',
          'Functional testing and validation',
          'Packaging and shipping preparation'
        ]
      },
      {
        title: 'Quality Assurance',
        description: 'Comprehensive quality control throughout fabrication.',
        items: [
          'Incoming material inspection',
          'In-process quality checks',
          'Final inspection and testing',
          'Continuity and megger testing',
          'Hi-pot and ground bond testing',
          'Functional testing protocols',
          'Visual inspection standards',
          'Measurement and verification',
          'Non-conformance reporting',
          'Corrective action procedures',
          'Quality documentation and records',
          'Customer acceptance and signoff'
        ]
      }
    ],
    benefits: [
      'Single-source responsibility',
      'Quality control throughout process',
      'Faster turnaround times',
      'Cost savings vs. outsourcing',
      'Custom solutions for unique needs',
      'Professional craftsmanship',
      'UL508A listed panel shop'
    ],
    tools: [
      'Haas CNC mills and lathes',
      'Bridgeport manual mills',
      'Metal band saws and cut-off saws',
      'Press brake and shear',
      'Miller and Lincoln welders',
      'Brady and Panduit labeling systems',
      'Fluke and Megger test equipment',
      'Mitutoyo measurement tools'
    ],
    processOverview: 'Every fabrication project follows our quality management system. We start with approved drawings, procure quality components, fabricate with skilled craftsmen, test thoroughly, and deliver with complete documentation. Our UL508A certification ensures panels meet North American safety standards.',
    stats: [
      { label: 'Panels Fabricated', value: '1200+' },
      { label: 'Machining Precision', value: '±0.001"' },
      { label: 'Quality Pass Rate', value: '98%' },
      { label: 'On-Time Delivery', value: '95%' }
    ]
  },
  {
    slug: 'installation-commissioning',
    icon: FaClipboardCheck,
    title: 'Installation & Commissioning',
    summary: 'Professional on-site installation, testing, and commissioning services with comprehensive training.',
    description: 'Our installation and commissioning services ensure your automation system is installed correctly, performs as designed, and your team is trained to operate and maintain it effectively. We manage every aspect of the deployment process for a smooth transition to production.',
    details: [
      'On-Site Installation',
      'System Commissioning',
      'Testing & Validation',
      'Operator Training'
    ],
    expandedDetails: [
      {
        title: 'Pre-Installation Planning',
        description: 'Thorough planning ensures smooth installation execution.',
        items: [
          'Site surveys and assessments',
          'Utility requirements verification (power, air, water)',
          'Floor space and layout confirmation',
          'Rigging and equipment access planning',
          'Permit and inspection coordination',
          'Safety planning and JSA',
          'Material staging and logistics',
          'Installation schedule development',
          'Coordination with customer maintenance',
          'Vendor and subcontractor management',
          'Contingency planning',
          'Communication protocols'
        ]
      },
      {
        title: 'Installation Execution',
        description: 'Professional installation by experienced technicians.',
        items: [
          'Equipment rigging and positioning',
          'Mechanical mounting and anchoring',
          'Precision alignment and leveling',
          'Electrical installation and terminations',
          'Pneumatic and hydraulic connections',
          'Network and communication wiring',
          'Instrumentation and sensor installation',
          'Safety device installation and verification',
          'Cable management and labeling',
          'Installation documentation (photos, logs)',
          'As-built drawing updates',
          'Punch list management'
        ]
      },
      {
        title: 'Commissioning & Startup',
        description: 'Systematic commissioning process for safe, reliable startup.',
        items: [
          'Pre-startup safety verification',
          'Power-up and initial checks',
          'Individual device testing',
          'Loop checking and calibration',
          'Control system verification',
          'HMI and SCADA testing',
          'Safety system validation',
          'Interlock and E-stop testing',
          'Motion and servo tuning',
          'Process optimization',
          'Production trial runs',
          'Performance acceptance testing'
        ]
      },
      {
        title: 'Training & Support',
        description: 'Comprehensive training programs for operators and maintenance.',
        items: [
          'Operator training and certification',
          'Maintenance technician training',
          'HMI navigation and control',
          'Troubleshooting procedures',
          'Preventive maintenance training',
          'Safety system operation',
          'Spare parts identification',
          'Documentation handover',
          'On-site support period',
          'Remote support setup',
          '24/7 emergency support available',
          'Annual refresher training'
        ]
      }
    ],
    benefits: [
      'Expert installation reduces risks',
      'Faster commissioning and startup',
      'Comprehensive testing and validation',
      'Trained and confident operators',
      'Complete documentation package',
      'Ongoing support and service',
      'Peace of mind for production'
    ],
    tools: [
      'Fluke test and measurement equipment',
      'Megger insulation testers',
      'Alignment lasers and levels',
      'Rigging and lifting equipment',
      'Hand and power tools (Milwaukee, DeWalt)',
      'Laptop and diagnostic software',
      'TeamViewer remote support',
      'Project management software'
    ],
    processOverview: 'Our commissioning process follows a detailed checklist-based approach with sign-off at each stage. We document all testing, provide comprehensive training, and remain on-site until the system is running smoothly in production. Post-commissioning support ensures long-term success.',
    stats: [
      { label: 'Systems Commissioned', value: '500+' },
      { label: 'On-Time Completion', value: '94%' },
      { label: 'Safety Incidents', value: '0' },
      { label: 'Uptime After 1 Year', value: '99%' }
    ]
  }
];
