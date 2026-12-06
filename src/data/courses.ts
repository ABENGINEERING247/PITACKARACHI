import { Course, CourseCategoryMeta } from '../types/portal';
import { COURSES_PART_1 } from './coursesPart1';
import { COURSES_PART_2 } from './coursesPart2';

export const COURSE_CATEGORIES: CourseCategoryMeta[] = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'Artificial Intelligence',
    codePrefix: 'AI',
    description:
      'Industrial machine learning, computer vision quality inspection, RAG pipelines, edge AI, and executive AI governance.',
  },
  {
    id: 'automation',
    label: 'Industrial Automation & Robotics',
    shortLabel: 'Automation & Robotics',
    codePrefix: 'AUT',
    description:
      'Siemens, Allen-Bradley, and Delta PLCs, SCADA/HMI, industrial robotics, hydraulics, VFDs, and Industry 4.0 telemetry.',
  },
  {
    id: 'management',
    label: 'Marketing & Management',
    shortLabel: 'Marketing & Mgmt',
    codePrefix: 'MGT',
    description:
      'ISO Lead Auditor tracks, Lean Six Sigma, PMP, supply chain, export compliance, and B2B industrial growth.',
  },
  {
    id: 'engineering',
    label: 'Core Engineering',
    shortLabel: 'Core Engineering',
    codePrefix: 'ENG',
    description:
      'CNC machining, TIG/MIG/SMAW welding, NDT inspection, HVACR, solar PV, switchgear, and precision tool & die making.',
  },
  {
    id: 'cadcam',
    label: 'CAD / CAM & Simulation',
    shortLabel: 'CAD / CAM & Sim',
    codePrefix: 'CAD',
    description:
      'AutoCAD, SolidWorks, Mastercam, Creo, CATIA, ANSYS FEA/CFD, Revit BIM/MEP, Siemens NX, and mold/die design.',
  },
  {
    id: 'digital',
    label: 'Digital & IT Courses',
    shortLabel: 'Digital & IT',
    codePrefix: 'DIT',
    description:
      'Full-stack engineering, Power BI & SQL analytics, Python automation, cybersecurity, cloud, DevOps, and Figma UI/UX.',
  },
];

export const ALL_COURSES: Course[] = [...COURSES_PART_1, ...COURSES_PART_2];
