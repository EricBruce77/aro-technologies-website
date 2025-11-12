import { FaIndustry, FaCar, FaLeaf, FaBoxes, FaFlask, FaWarehouse } from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface Project {
  slug: string;
  icon: IconType;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  timeline: string;
  highlights: string[];
  challenge?: string;
  solution?: string;
  results?: string;
  clientTestimonial?: {
    quote: string;
    author: string;
    position: string;
  };
  projectDetails?: {
    scope: string[];
    deliverables: string[];
    team: string[];
  };
  images?: string[];
  stats?: {
    label: string;
    value: string;
  }[];
}

export const projects: Project[] = [
  {
    slug: 'automotive-assembly-line',
    icon: FaCar,
    title: 'Automotive Assembly Line',
    category: 'Automotive Manufacturing',
    description: 'Complete automation solution for high-volume automotive parts assembly including robot integration and quality control systems.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    technologies: ['Allen-Bradley PLC', 'FANUC Robotics', 'Cognex Vision', 'SCADA'],
    timeline: '6 months',
    highlights: [
      '40% increase in production throughput',
      'Zero-defect quality control system',
      'Real-time production monitoring',
    ],
    challenge: 'A tier-1 automotive supplier needed to increase production capacity while maintaining stringent quality standards. Their existing manual assembly process was limiting throughput and experiencing quality issues due to human error.',
    solution: 'We designed and implemented a fully automated assembly line featuring six FANUC robots for pick-and-place operations, integrated with Cognex vision systems for 100% quality inspection. The Allen-Bradley ControlLogix PLC orchestrates the entire process, with FactoryTalk View SCADA providing real-time monitoring and data collection.',
    results: 'The automated system achieved a 40% increase in throughput while eliminating quality defects. Real-time SCADA monitoring provides complete traceability and OEE tracking. The client recovered their investment in less than 18 months through increased productivity and reduced scrap.',
    projectDetails: {
      scope: [
        'System design and engineering',
        'Robot cell design and safety guarding',
        'PLC and robot programming',
        'Vision system integration',
        'SCADA development',
        'Panel fabrication and wiring',
        'On-site installation and commissioning',
        'Operator training'
      ],
      deliverables: [
        'Turnkey automated assembly line',
        'Allen-Bradley ControlLogix control system',
        '6 FANUC robots with custom end effectors',
        'Cognex vision inspection system',
        'FactoryTalk View SCADA',
        'Safety light curtains and interlocks',
        'Complete documentation and training'
      ],
      team: [
        '2 Project Engineers',
        '3 PLC Programmers',
        '2 Robot Programmers',
        '1 Vision Systems Specialist',
        '4 Installation Technicians',
        '1 Safety Engineer'
      ]
    },
    clientTestimonial: {
      quote: 'ARO Technologies delivered an exceptional automated solution that exceeded our expectations. Their expertise in robotics and vision systems was evident throughout the project.',
      author: 'John Smith',
      position: 'Plant Manager'
    },
    stats: [
      { label: 'Throughput Increase', value: '40%' },
      { label: 'Defect Rate', value: '0%' },
      { label: 'ROI Period', value: '18 mo' },
      { label: 'System Uptime', value: '99.2%' }
    ]
  },
  {
    slug: 'food-processing-automation',
    icon: FaLeaf,
    title: 'Food Processing Automation',
    category: 'Food & Beverage',
    description: 'Sanitary design automation systems for food processing facility with full SCADA integration and traceability.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&q=80',
    technologies: ['Siemens PLC', 'Ignition SCADA', 'Stainless Steel Panels', 'Batch Control'],
    timeline: '4 months',
    highlights: [
      'FDA-compliant sanitary design',
      'Full batch traceability',
      'Automated CIP integration',
    ],
    challenge: 'A food processing facility required a complete automation upgrade to meet FDA compliance requirements while improving efficiency. The existing system lacked proper traceability and the manual CIP process was time-consuming and inconsistent.',
    solution: 'We implemented a Siemens S7-1500 control system with sanitary-design stainless steel control panels. The Ignition SCADA system provides complete batch tracking and traceability. Automated CIP (clean-in-place) sequences ensure consistent cleaning and FDA compliance.',
    results: 'The facility achieved FDA compliance with full traceability of all batches. The automated CIP system reduced cleaning time by 50% and ensured consistent sanitation. Production efficiency increased by 25% through optimized batch control.',
    projectDetails: {
      scope: [
        'FDA compliance assessment',
        'Control system design',
        'Sanitary panel fabrication',
        'Batch control programming',
        'SCADA system development',
        'CIP automation',
        'Validation and documentation',
        'Operator and maintenance training'
      ],
      deliverables: [
        'Siemens S7-1500 control system',
        'Stainless steel control panels (NEMA 4X)',
        'Ignition SCADA with batch tracking',
        'Automated CIP system',
        'Recipe management system',
        'Full traceability and reporting',
        'Validation documentation package'
      ],
      team: [
        '1 Project Manager',
        '2 Control Engineers',
        '1 SCADA Developer',
        '2 Panel Fabricators',
        '2 Installation Technicians',
        '1 Validation Specialist'
      ]
    },
    stats: [
      { label: 'CIP Time Reduction', value: '50%' },
      { label: 'Efficiency Gain', value: '25%' },
      { label: 'FDA Compliance', value: '100%' },
      { label: 'Batch Traceability', value: '100%' }
    ]
  },
  {
    slug: 'pharmaceutical-packaging',
    icon: FaFlask,
    title: 'Pharmaceutical Packaging',
    category: 'Pharmaceutical',
    description: 'Precision control systems for pharmaceutical packaging line meeting stringent regulatory requirements.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    technologies: ['Beckhoff PLC', 'Serialization', 'Vision Inspection', '21 CFR Part 11'],
    timeline: '5 months',
    highlights: [
      'GMP-compliant control system',
      'Track & trace serialization',
      'Electronic batch records',
    ],
    challenge: 'A pharmaceutical manufacturer needed a high-speed packaging line with serialization for track-and-trace compliance, electronic batch records meeting 21 CFR Part 11, and integration with their existing MES system.',
    solution: 'We developed a Beckhoff TwinCAT control system with integrated serialization and vision inspection. The system validates package contents, applies serialized labels, performs vision verification, and maintains complete electronic batch records with digital signatures.',
    results: 'The packaging line operates at 150 packages per minute with 99.9% uptime. Full serialization and track-and-trace capability ensures regulatory compliance. Electronic batch records eliminate paper-based processes and provide complete audit trails.',
    projectDetails: {
      scope: [
        'GMP gap analysis',
        'Control system architecture',
        'Serialization system design',
        'Vision inspection programming',
        'MES integration',
        '21 CFR Part 11 compliance',
        'IQ/OQ/PQ validation',
        'Training and documentation'
      ],
      deliverables: [
        'Beckhoff TwinCAT control system',
        'Serialization and labeling',
        'Vision inspection system',
        'Electronic batch records (EBR)',
        'MES integration',
        'Alarm and audit trail system',
        'Complete validation documentation',
        'User requirement specification (URS)'
      ],
      team: [
        '1 Validation Engineer',
        '2 Control Engineers',
        '1 Serialization Specialist',
        '1 Vision Systems Engineer',
        '2 Installation Technicians',
        '1 Quality Assurance Lead'
      ]
    },
    stats: [
      { label: 'Packaging Speed', value: '150 ppm' },
      { label: 'System Uptime', value: '99.9%' },
      { label: 'Serialization Rate', value: '100%' },
      { label: 'Paper Reduction', value: '100%' }
    ]
  },
  {
    slug: 'material-handling-system',
    icon: FaIndustry,
    title: 'Material Handling System',
    category: 'Manufacturing',
    description: 'Automated material handling and sorting system with conveyor controls and robotic pick-and-place.',
    image: 'https://images.unsplash.com/photo-1581091870621-191c4b5e6c4b?w=800&q=80',
    technologies: ['Rockwell PLC', 'ABB Robots', 'RFID Tracking', 'WMS Integration'],
    timeline: '8 months',
    highlights: [
      '99.9% sorting accuracy',
      '3x warehouse throughput',
      'Reduced labor costs by 50%',
    ],
    challenge: 'A distribution center was struggling with manual material handling processes that limited throughput and caused frequent sorting errors. They needed an automated solution that could integrate with their warehouse management system (WMS).',
    solution: 'We designed and installed a comprehensive automated material handling system featuring conveyor controls, RFID tracking, ABB robots for pick-and-place operations, and full integration with their WMS. The system automatically routes products to the correct shipping lanes based on real-time data.',
    results: 'The automated system tripled warehouse throughput while achieving 99.9% sorting accuracy. Labor costs were reduced by 50% as workers were redeployed to value-added tasks. Real-time RFID tracking provides complete visibility of all materials.',
    projectDetails: {
      scope: [
        'Material flow analysis',
        'System design and layout',
        'Conveyor and sortation equipment',
        'RFID tracking system',
        'Robot cells for case picking',
        'WMS integration',
        'Safety systems and guarding',
        'Installation and commissioning'
      ],
      deliverables: [
        '500 feet of powered conveyors',
        'Pop-up wheel sortation system',
        'RFID readers and tags',
        '4 ABB robots for case picking',
        'Allen-Bradley ControlLogix PLC',
        'WMS integration middleware',
        'Safety light curtains and scanners',
        'Operator interface and reporting'
      ],
      team: [
        '1 Project Manager',
        '2 Controls Engineers',
        '2 Robot Programmers',
        '1 RFID Specialist',
        '1 Integration Engineer',
        '6 Installation Technicians',
        '1 Safety Consultant'
      ]
    },
    stats: [
      { label: 'Throughput Increase', value: '3x' },
      { label: 'Sorting Accuracy', value: '99.9%' },
      { label: 'Labor Cost Reduction', value: '50%' },
      { label: 'ROI Period', value: '24 mo' }
    ]
  },
  {
    slug: 'warehouse-management',
    icon: FaWarehouse,
    title: 'Warehouse Management',
    category: 'Logistics',
    description: 'Integrated warehouse automation with inventory tracking, automated storage, and retrieval systems.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    technologies: ['Siemens PLC', 'SAP Integration', 'Barcode Scanning', 'AGV Systems'],
    timeline: '10 months',
    highlights: [
      'Real-time inventory visibility',
      'Automated put-away & picking',
      '75% space utilization improvement',
    ],
    challenge: 'A major distributor needed to maximize warehouse space utilization while improving inventory accuracy and order fulfillment speed. Their existing racking and manual processes were inefficient and error-prone.',
    solution: 'We implemented an automated storage and retrieval system (AS/RS) with Siemens control system, automated guided vehicles (AGVs) for material transport, barcode scanning for inventory tracking, and full integration with their SAP ERP system. The system automates put-away, picking, and cycle counting.',
    results: 'Space utilization improved by 75% through high-density AS/RS. Real-time inventory tracking achieved 99.8% accuracy. Order fulfillment time was reduced by 60%, and AGVs eliminated manual forklift traffic.',
    projectDetails: {
      scope: [
        'Warehouse layout optimization',
        'AS/RS system design',
        'AGV path planning',
        'Control system programming',
        'Barcode scanning integration',
        'SAP ERP integration',
        'Warehouse management system',
        'Installation and training'
      ],
      deliverables: [
        '50-foot tall AS/RS with cranes',
        '10 automated guided vehicles',
        'Barcode scanning infrastructure',
        'Siemens S7-1500 control system',
        'SAP integration middleware',
        'Warehouse control system (WCS)',
        'Real-time inventory dashboard',
        'Cycle counting automation'
      ],
      team: [
        '1 Senior Project Manager',
        '3 Controls Engineers',
        '1 AGV Specialist',
        '1 SAP Integration Consultant',
        '2 Network Engineers',
        '8 Installation Technicians',
        '1 Training Coordinator'
      ]
    },
    stats: [
      { label: 'Space Utilization', value: '+75%' },
      { label: 'Inventory Accuracy', value: '99.8%' },
      { label: 'Fulfillment Speed', value: '+60%' },
      { label: 'Forklift Traffic', value: '-80%' }
    ]
  },
  {
    slug: 'packaging-line-control',
    icon: FaBoxes,
    title: 'Packaging Line Control',
    category: 'Packaging',
    description: 'High-speed packaging line automation with vision inspection and reject systems.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&q=80',
    technologies: ['Allen-Bradley PLC', 'Keyence Vision', 'HMI Panels', 'OEE Monitoring'],
    timeline: '3 months',
    highlights: [
      '150 packages per minute',
      '99.8% quality pass rate',
      'Reduced downtime by 60%',
    ],
    challenge: 'A consumer goods manufacturer needed to upgrade an aging packaging line that was experiencing frequent downtime and quality issues. The existing controls were obsolete with no spare parts available.',
    solution: 'We replaced the entire control system with Allen-Bradley CompactLogix PLCs, implemented Keyence vision inspection for quality verification, added automatic reject systems, and developed an intuitive HMI with real-time OEE monitoring and downtime tracking.',
    results: 'The modernized packaging line runs at 150 packages per minute with 99.8% quality pass rate. Downtime was reduced by 60% through predictive maintenance alerts and improved diagnostics. Real-time OEE monitoring drives continuous improvement.',
    projectDetails: {
      scope: [
        'Control system modernization',
        'Vision inspection integration',
        'Reject system automation',
        'HMI development with OEE',
        'Ethernet/IP network',
        'Spare parts strategy',
        'Downtime reduction program',
        'Operator training'
      ],
      deliverables: [
        'Allen-Bradley CompactLogix PLC',
        'Keyence multi-camera vision system',
        'Pneumatic reject mechanisms',
        'PanelView Plus HMI with OEE',
        'Ethernet/IP network infrastructure',
        'Predictive maintenance alerts',
        'Recipe management system',
        'Remote diagnostics capability'
      ],
      team: [
        '1 Project Engineer',
        '2 PLC Programmers',
        '1 Vision Systems Engineer',
        '1 HMI Developer',
        '3 Installation Technicians'
      ]
    },
    stats: [
      { label: 'Line Speed', value: '150 ppm' },
      { label: 'Quality Pass Rate', value: '99.8%' },
      { label: 'Downtime Reduction', value: '60%' },
      { label: 'OEE Improvement', value: '+25%' }
    ]
  }
];
