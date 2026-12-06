import {
  Activity,
  Award,
  BarChart3,
  Bot,
  Box,
  Brain,
  Briefcase,
  Cable,
  CircuitBoard,
  Cloud,
  Code2,
  Cog,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  Flame,
  Gauge,
  Globe,
  HardDrive,
  Layers,
  Lock,
  Network,
  PenTool,
  Ruler,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  TrendingUp,
  Truck,
  Wind,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { Course, CourseCategoryId } from '../types/portal';

interface CourseLogoProps {
  course: Course;
  size?: 'sm' | 'md';
}

interface LogoMatch {
  Icon: typeof Cpu;
  bgClass: string;
  iconClass: string;
  label: string;
}

function resolveCourseLogo(course: Course): LogoMatch {
  const text = `${course.title} ${course.tools}`.toLowerCase();

  // Topic-specific technical logos inside each discipline
  if (course.categoryId === 'ai') {
    if (text.includes('vision') || text.includes('inspection') || text.includes('optical') || text.includes('thermal') || text.includes('video')) {
      return { Icon: Eye, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Computer Vision' };
    }
    if (text.includes('agent') || text.includes('chatbot') || text.includes('voice') || text.includes('speech')) {
      return { Icon: Bot, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'AI Agents' };
    }
    if (text.includes('edge') || text.includes('jetson') || text.includes('tinyml') || text.includes('esp32')) {
      return { Icon: Cpu, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Edge AI' };
    }
    if (text.includes('llm') || text.includes('rag') || text.includes('prompt') || text.includes('generative') || text.includes('nlp')) {
      return { Icon: Sparkles, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Generative AI & LLMs' };
    }
    if (text.includes('graph') || text.includes('vector') || text.includes('mlops') || text.includes('pipeline')) {
      return { Icon: Network, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'MLOps & Data' };
    }
    return { Icon: Brain, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Machine Learning' };
  }

  if (course.categoryId === 'automation') {
    if (text.includes('robot') || text.includes('cobot') || text.includes('agv')) {
      return { Icon: Bot, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Industrial Robotics' };
    }
    if (text.includes('plc') || text.includes('siemens') || text.includes('allen-bradley') || text.includes('codesys')) {
      return { Icon: CircuitBoard, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'PLC Control' };
    }
    if (text.includes('scada') || text.includes('hmi') || text.includes('dcs') || text.includes('oee')) {
      return { Icon: Activity, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'SCADA & HMI' };
    }
    if (text.includes('pneumatic') || text.includes('hydraulic') || text.includes('valve') || text.includes('boiler')) {
      return { Icon: Gauge, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Fluid & Process' };
    }
    if (text.includes('vfd') || text.includes('motor') || text.includes('servo') || text.includes('generator') || text.includes('power factor')) {
      return { Icon: Zap, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Drives & Motion' };
    }
    if (text.includes('iiot') || text.includes('mqtt') || text.includes('opc') || text.includes('lorawan')) {
      return { Icon: Workflow, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'IIoT & Telemetry' };
    }
    return { Icon: Cog, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Automation' };
  }

  if (course.categoryId === 'management') {
    if (text.includes('iso') || text.includes('audit') || text.includes('haccp') || text.includes('halal') || text.includes('compliance')) {
      return { Icon: Award, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'ISO & Compliance' };
    }
    if (text.includes('supply') || text.includes('logistics') || text.includes('warehouse') || text.includes('freight') || text.includes('export') || text.includes('fleet')) {
      return { Icon: Truck, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Supply Chain & Export' };
    }
    if (text.includes('marketing') || text.includes('seo') || text.includes('sales') || text.includes('e-commerce') || text.includes('linkedin')) {
      return { Icon: TrendingUp, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Growth & Marketing' };
    }
    if (text.includes('six sigma') || text.includes('spc') || text.includes('financial') || text.includes('budget')) {
      return { Icon: BarChart3, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Quality & Analytics' };
    }
    if (text.includes('safety') || text.includes('45001')) {
      return { Icon: ShieldCheck, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'HSE Safety' };
    }
    return { Icon: Briefcase, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Management' };
  }

  if (course.categoryId === 'engineering') {
    if (text.includes('welding') || text.includes('tig') || text.includes('mig') || text.includes('smaw') || text.includes('boiler') || text.includes('foundry') || text.includes('heat treatment')) {
      return { Icon: Flame, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Thermal & Welding' };
    }
    if (text.includes('solar') || text.includes('pv') || text.includes('bess')) {
      return { Icon: Sun, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Solar & Energy' };
    }
    if (text.includes('electrical') || text.includes('switchgear') || text.includes('ev ') || text.includes('arc flash') || text.includes('earthing')) {
      return { Icon: Zap, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Electrical & EV' };
    }
    if (text.includes('hvac') || text.includes('chiller') || text.includes('refrigeration') || text.includes('ventilation') || text.includes('cleanroom')) {
      return { Icon: Wind, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'HVACR Systems' };
    }
    if (text.includes('cnc') || text.includes('lathe') || text.includes('milling') || text.includes('edm') || text.includes('die') || text.includes('grinding')) {
      return { Icon: Settings, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'CNC & Tooling' };
    }
    if (text.includes('ndt') || text.includes('metrology') || text.includes('vibration') || text.includes('inspection')) {
      return { Icon: FileCheck2, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'NDT & Inspection' };
    }
    return { Icon: Wrench, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Core Engineering' };
  }

  if (course.categoryId === 'cadcam') {
    if (text.includes('ansys') || text.includes('fea') || text.includes('cfd') || text.includes('comsol') || text.includes('moldflow') || text.includes('etap')) {
      return { Icon: Layers, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'FEA / CFD Simulation' };
    }
    if (text.includes('solidworks') || text.includes('creo') || text.includes('catia') || text.includes('nx') || text.includes('inventor') || text.includes('3d printing')) {
      return { Icon: Box, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: '3D CAD Modeling' };
    }
    if (text.includes('mastercam') || text.includes('powermill') || text.includes('camotics') || text.includes('artcam')) {
      return { Icon: Cog, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'CAM Toolpaths' };
    }
    if (text.includes('pcb') || text.includes('electrical') || text.includes('eplan') || text.includes('harness')) {
      return { Icon: Cable, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'ECAD & Schematics' };
    }
    if (text.includes('revit') || text.includes('navisworks') || text.includes('staad') || text.includes('tekla') || text.includes('civil')) {
      return { Icon: Ruler, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'BIM & Structural' };
    }
    return { Icon: Compass, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'CAD Drafting' };
  }

  // Digital & IT
  if (text.includes('cyber') || text.includes('hacking') || text.includes('soc') || text.includes('penetration') || text.includes('forensics') || text.includes('iso 27001')) {
    return { Icon: Lock, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'Cybersecurity' };
  }
  if (text.includes('cloud') || text.includes('aws') || text.includes('azure') || text.includes('docker') || text.includes('kubernetes') || text.includes('serverless')) {
    return { Icon: Cloud, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Cloud & DevOps' };
  }
  if (text.includes('sql') || text.includes('power bi') || text.includes('data') || text.includes('tableau') || text.includes('looker') || text.includes('excel')) {
    return { Icon: Database, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Data & Analytics' };
  }
  if (text.includes('figma') || text.includes('graphic') || text.includes('video') || text.includes('three.js')) {
    return { Icon: PenTool, bgClass: 'bg-amber-50 border-amber-200', iconClass: 'text-[#B45309]', label: 'UI/UX & Design' };
  }
  if (text.includes('flutter') || text.includes('react native') || text.includes('mobile') || text.includes('whatsapp')) {
    return { Icon: Smartphone, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Mobile & Messaging' };
  }
  if (text.includes('linux') || text.includes('bash') || text.includes('git') || text.includes('qa')) {
    return { Icon: Terminal, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'Systems & QA' };
  }
  if (text.includes('gis') || text.includes('qgis') || text.includes('seo') || text.includes('e-commerce')) {
    return { Icon: Globe, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Web & Spatial' };
  }
  if (text.includes('hardware') || text.includes('mikrotik') || text.includes('windows server')) {
    return { Icon: HardDrive, bgClass: 'bg-slate-100 border-slate-200', iconClass: 'text-[#0A192F]', label: 'IT Infrastructure' };
  }
  return { Icon: Code2, bgClass: 'bg-emerald-50 border-emerald-200', iconClass: 'text-[#01411C]', label: 'Software Engineering' };
}

export function getCategoryIcon(categoryId: CourseCategoryId) {
  switch (categoryId) {
    case 'ai':
      return Brain;
    case 'automation':
      return Cog;
    case 'management':
      return Briefcase;
    case 'engineering':
      return Wrench;
    case 'cadcam':
      return Compass;
    case 'digital':
      return Code2;
  }
}

export function CourseLogo({ course, size = 'sm' }: CourseLogoProps) {
  const { Icon, bgClass, iconClass, label } = resolveCourseLogo(course);
  const boxSize = size === 'md' ? 'w-11 h-11' : 'w-9 h-9';
  const iconSize = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div
      title={label}
      aria-hidden="true"
      className={`${boxSize} shrink-0 rounded-lg border ${bgClass} flex items-center justify-center`}
    >
      <Icon className={`${iconSize} ${iconClass}`} strokeWidth={2} />
    </div>
  );
}
