import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, ArrowUpRight, Mail, ChevronDown, ArrowRight, Terminal, Layers, Zap, Lightbulb, FlaskConical, Compass, Sparkles, Rocket, Brain, Eye, Code2, MousePointer2, Clock, GraduationCap, Briefcase, Award, ExternalLink } from 'lucide-react';
import { setScrollProgress } from '@/lib/scrollStore';

const PythonIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M15.9 2c-1.4 0-2.7.2-3.8.5C9 3.3 8.4 4.6 8.4 6.5v2.8h7.5v.9H6.4c-2.2 0-4.1 1.3-4.7 3.8-.7 2.9-.7 4.7 0 7.7.5 2.2 1.8 3.8 4 3.8h2.6v-3.4c0-2.5 2.1-4.6 4.7-4.6h7.5c2.1 0 3.7-1.7 3.7-3.8V6.5c0-2-1.7-3.5-3.7-3.9-1.3-.3-2.7-.6-4.6-.6zM11.6 4.6c.8 0 1.4.6 1.4 1.4s-.6 1.4-1.4 1.4c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4z" fill="#3776AB"/><path d="M25.7 10.2v3.3c0 2.6-2.2 4.7-4.7 4.7H13.5c-2.1 0-3.7 1.8-3.7 3.8v7.2c0 2 1.8 3.2 3.7 3.8 2.3.7 4.5.8 7.5 0 1.8-.6 3.7-1.7 3.7-3.8v-2.8h-7.5v-.9h11.2c2.2 0 3-1.5 3.7-3.8.7-2.3.7-4.6 0-7.7-.5-2.2-1.5-3.8-3.7-3.8h-2.7zm-4.3 15c.8 0 1.4.6 1.4 1.4s-.6 1.4-1.4 1.4c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4z" fill="#FFD43B"/></svg>
);
const JavaScriptIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><rect width="32" height="32" rx="2" fill="#F7DF1E"/><path d="M8.4 27.2l2.5-1.5c.5.9 1 1.6 2 1.6 1 0 1.7-.4 1.7-2v-10.8h3.1v10.9c0 3.2-1.9 4.7-4.7 4.7-2.5 0-3.9-1.3-4.6-2.9zm10.9-.3l2.5-1.4c.6 1.1 1.4 1.8 2.8 1.8 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.4-2-3.4-4.3 0-2.2 1.6-3.8 4.2-3.8 1.8 0 3.1.6 4.1 2.3l-2.2 1.5c-.5-.9-1-1.2-1.8-1.2-.8 0-1.4.5-1.4 1.2 0 .8.5 1.2 1.7 1.7l.7.3c2.4 1.1 3.8 2.1 3.8 4.5 0 2.6-2 4-4.7 4-2.6 0-4.3-1.3-5.1-2.9z" fill="#323330"/></svg>
);
const SQLIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><ellipse cx="16" cy="8" rx="12" ry="5" fill="none" stroke="#336791" strokeWidth="2"/><path d="M4 8v16c0 2.8 5.4 5 12 5s12-2.2 12-5V8" fill="none" stroke="#336791" strokeWidth="2"/><ellipse cx="16" cy="16" rx="12" ry="5" fill="none" stroke="#336791" strokeWidth="1.5" opacity="0.5"/><text x="16" y="22" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#336791">SQL</text></svg>
);
const ReactIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><circle cx="16" cy="16" r="2.5" fill="#61DAFB"/><ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="#61DAFB" strokeWidth="1.5"/><ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 16 16)"/></svg>
);
const NodeIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M16 2.5L3 10v12l13 7.5L29 22V10L16 2.5z" fill="#339933" opacity="0.15"/><path d="M16 2.5L3 10v12l13 7.5L29 22V10L16 2.5z" fill="none" stroke="#339933" strokeWidth="1.5"/><text x="16" y="19" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#339933">N</text></svg>
);
const MongoIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M16 2c-.5 3-1.5 5-3.5 7.5-2 2.5-3 4.5-3 7.5 0 5 3 9 6.5 13 .3.5.3.5.5 0 3.5-4 6.5-8 6.5-13 0-3-1-5-3-7.5C18 7 17 5 16 2z" fill="#4FAA41" opacity="0.9"/><path d="M15.5 24c-.2-1.5-.5-2.5-.5-3.5 0-2 .5-3 1-4.5.5 1.5 1 2.5 1 4.5 0 1-.3 2-.5 3.5" fill="#3F9C35"/></svg>
);
const RestIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><rect x="3" y="6" width="26" height="20" rx="3" fill="none" stroke="#E44D26" strokeWidth="1.5"/><path d="M3 12h26M10 12v14M22 12v14" stroke="#E44D26" strokeWidth="1" opacity="0.4"/><text x="16" y="10.5" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#E44D26">API</text><circle cx="8" cy="19" r="2" fill="#E44D26" opacity="0.6"/><circle cx="16" cy="19" r="2" fill="#E44D26" opacity="0.6"/><circle cx="24" cy="19" r="2" fill="#E44D26" opacity="0.6"/></svg>
);
const TailwindIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M9 13.7C10.2 9.2 12.8 7 16.8 7c6 0 6.8 4.5 9.8 5.2 2 .5 3.8-.2 5.2-2.2-1.2 4.5-3.8 6.8-7.8 6.8-6 0-6.8-4.5-9.8-5.2-2-.5-3.8.2-5.2 2.2zM1 24.7C2.2 20.2 4.8 18 8.8 18c6 0 6.8 4.5 9.8 5.2 2 .5 3.8-.2 5.2-2.2-1.2 4.5-3.8 6.8-7.8 6.8-6 0-6.8-4.5-9.8-5.2-2-.5-3.8.2-5.2 2.2z" fill="#06B6D4"/></svg>
);
const ThreeIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M4 26L16 4l12 22H4z" fill="none" stroke="#049EF4" strokeWidth="1.5"/><path d="M10 19L16 8l6 11H10z" fill="none" stroke="#049EF4" strokeWidth="1.2" opacity="0.6"/><circle cx="16" cy="16" r="1.5" fill="#049EF4"/></svg>
);
const TypeScriptIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><rect width="32" height="32" rx="2" fill="#3178C6"/><path d="M7 17h4v10h3V17h4v-2.5H7V17zm13.5-2.5v12.4c1.5.6 3 .9 4.6.9 1.5 0 2.7-.3 3.6-1 .9-.7 1.3-1.7 1.3-3 0-1-.3-1.8-.8-2.4-.6-.6-1.5-1.1-2.8-1.6-1-.4-1.6-.7-2-1-.3-.3-.5-.7-.5-1.1 0-.4.2-.8.5-1 .3-.3.8-.4 1.4-.4 1.2 0 2.5.4 3.7 1.1v-2.5c-1.1-.5-2.4-.8-3.7-.8-1.5 0-2.7.4-3.6 1.1-.9.7-1.3 1.7-1.3 2.9 0 1.7 1.1 3 3.3 3.8.9.3 1.5.7 1.8 1 .3.3.5.7.5 1.1 0 .5-.2.8-.6 1.1-.4.3-.9.4-1.6.4-1.3 0-2.8-.5-4.2-1.4v2.7" fill="white"/></svg>
);
const DjangoIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><rect width="32" height="32" rx="2" fill="#092E20"/><path d="M13 5h4v16.5c-2.1.4-3.6.5-5.3.5-5 0-7.6-2.3-7.6-6.6 0-4.1 2.8-6.8 7.1-6.8.6 0 1.1.1 1.8.2V5zm0 7.3c-.5-.1-.9-.2-1.4-.2-2.1 0-3.3 1.3-3.3 3.5 0 2.1 1.1 3.3 3.2 3.3.5 0 .9 0 1.5-.1v-6.5zM21 8.5c-1.4 0-2.5-1.1-2.5-2.5S19.6 3.5 21 3.5c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5zM19 27V10h4v17h-4z" fill="white"/></svg>
);
const PostmanIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><circle cx="16" cy="16" r="13" fill="#FF6C37" opacity="0.15"/><circle cx="16" cy="16" r="13" fill="none" stroke="#FF6C37" strokeWidth="1.5"/><path d="M10 16h12M18 12l4 4-4 4" fill="none" stroke="#FF6C37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const SeleniumIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><rect x="3" y="3" width="26" height="26" rx="4" fill="none" stroke="#43B02A" strokeWidth="1.5"/><text x="16" y="20" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#43B02A">Se</text></svg>
);
const GitIcon = () => (
  <svg viewBox="0 0 32 32" className="w-full h-full"><path d="M29.5 15.1L16.9 2.5c-.7-.7-1.8-.7-2.5 0l-2.6 2.6 3.3 3.3c.8-.3 1.7-.1 2.3.5.6.6.8 1.5.5 2.3l3.2 3.2c.8-.3 1.7-.1 2.3.5.9.9.9 2.3 0 3.1-.9.9-2.3.9-3.1 0-.7-.7-.8-1.6-.5-2.4l-3-3v7.8c.2.1.4.3.6.5.9.9.9 2.3 0 3.1-.9.9-2.3.9-3.1 0-.9-.9-.9-2.3 0-3.1.3-.3.6-.4.9-.5v-7.9c-.3-.1-.6-.3-.9-.5-.7-.7-.8-1.6-.5-2.4l-3.2-3.2L2.5 14.4c-.7.7-.7 1.8 0 2.5l12.6 12.6c.7.7 1.8.7 2.5 0l12.5-12.5c.7-.7.7-1.8-.1-2.5z" fill="#F05032"/></svg>
);

const skillIcons: Record<string, () => JSX.Element> = {
  "Python": PythonIcon,
  "JavaScript": JavaScriptIcon,
  "SQL": SQLIcon,
  "React.js": ReactIcon,
  "Node.js": NodeIcon,
  "MongoDB": MongoIcon,
  "REST APIs": RestIcon,
  "Tailwind CSS": TailwindIcon,
  "Three.js": ThreeIcon,
  "TypeScript": TypeScriptIcon,
  "Django": DjangoIcon,
  "Postman": PostmanIcon,
  "Selenium": SeleniumIcon,
  "Git": GitIcon,
};

const playfulAnimations = [
  { rotate: [0, -15, 15, -8, 8, 0], scale: [1, 1.3, 0.9, 1.15, 1] },
  { rotate: [0, 360], scale: [1, 1.2, 1] },
  { y: [0, -12, 0, -6, 0], scale: [1, 1.1, 1, 1.05, 1] },
  { rotate: [0, -20, 20, -10, 10, 0], x: [0, -3, 3, -1, 1, 0] },
  { scale: [1, 1.4, 0.85, 1.1, 1], rotate: [0, 0, 0, 0, 0] },
  { rotate: [0, 0, 0], scale: [1, 0.7, 1.3, 1], y: [0, 3, -3, 0] },
];

const skills = [
  { name: "Python", category: "core" },
  { name: "JavaScript", category: "frontend" },
  { name: "SQL", category: "backend" },
  { name: "React.js", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Three.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Django", category: "backend" },
  { name: "Git", category: "core" },
];

const selectedWork = [
  {
    title: "Immersive 3D Portfolio",
    role: "Design & Development",
    desc: "Scroll-driven cinematic cityscape with 8-waypoint camera, real-time parallax, and 60fps section transitions.",
    tags: ["Three.js", "React", "WebGL"],
    accent: "#8b5cf6",
    year: "2025",
  },
  {
    title: "Bernardino Martin HVAC & Solar",
    role: "Full-Stack Developer",
    desc: "Business website with online booking system, admin panel, SEO optimization, and cloud deployment for an HVAC & solar company.",
    tags: ["Node.js", "Express.js", "PostgreSQL"],
    accent: "#00ff88",
    year: "2025",
    link: "https://www.bernardinomartinhvac.com",
  },
  {
    title: "Edu Centre — E-Learning LMS",
    role: "Project Lead",
    desc: "Full-stack Learning Management System with RESTful APIs, responsive frontend, and MongoDB data layer.",
    tags: ["Node.js", "React", "MongoDB"],
    accent: "#f59e0b",
    year: "2022–23",
  },
  {
    title: "Tranquil Shelters",
    role: "Frontend Developer",
    desc: "Real estate web app with Django backend, JWT authentication, property search APIs, and Postman-validated endpoints.",
    tags: ["Django", "REST APIs", "JWT"],
    accent: "#38bdf8",
    year: "2021–22",
  },
];

const journeyItems = [
  {
    year: "2024 – Present",
    title: "Escalation Engineer",
    desc: "Investigating platform-level issues, SQL-based data debugging, cross-functional incident resolution, and root cause analysis.",
    icon: Briefcase,
    accent: "#6366f1",
  },
  {
    year: "2022 – 2023",
    title: "Project Lead — Edu Centre",
    desc: "Designed and built a full-stack E-Learning Management System with Node.js APIs, React frontend, and MongoDB.",
    icon: Rocket,
    accent: "#f59e0b",
  },
  {
    year: "2021 – 2022",
    title: "Frontend Developer & Python Lead",
    desc: "Built a real estate web app with Django. Led Python sessions at Google Developer Student Club, mentoring peers.",
    icon: Code2,
    accent: "#10b981",
  },
  {
    year: "2019 – 2023",
    title: "B.Tech Computer Science",
    desc: "Data Structures, Algorithms, Operating Systems, Computer Networks, Databases, Software Testing, Machine Learning.",
    icon: GraduationCap,
    accent: "#ec4899",
  },
];

const labExperiments = [
  { title: "Particle Fields", desc: "GPU-accelerated particle systems with pointer-reactive physics", icon: Sparkles, color: "#6366f1" },
  { title: "GLSL Shaders", desc: "Custom fragment shaders — noise fields and procedural textures", icon: FlaskConical, color: "#a78bfa" },
  { title: "Physics Sandbox", desc: "Verlet integration, spring dynamics, and soft-body simulations", icon: Rocket, color: "#f59e0b" },
];

const exploringItems = [
  { name: "Snowflake", desc: "Cloud data platform", progress: 35 },
  { name: "Azure (AZ-900)", desc: "Cloud fundamentals", progress: 60 },
  { name: "Automation", desc: "Python scripting", progress: 70 },
  { name: "Selenium", desc: "Test automation", progress: 30 },
];

const proofStats = [
  { value: "3+", label: "Years Building" },
  { value: "10+", label: "Projects Shipped" },
  { value: "90%+", label: "CSAT Score" },
];

const cinematicEase = [0.16, 1, 0.3, 1] as const;
const smoothEase = [0.25, 0.46, 0.45, 0.94] as const;
const luxuryEase = [0.22, 0.68, 0, 1] as const;

const sections = [
  { id: 0, label: "HOME" },
  { id: 1, label: "ABOUT" },
  { id: 2, label: "WORK" },
  { id: 3, label: "STACK" },
  { id: 4, label: "LAB" },
  { id: 5, label: "JOURNEY" },
  { id: 6, label: "NEXT" },
  { id: 7, label: "CONNECT" },
];

const sectionThresholds = [0, 0.08, 0.20, 0.34, 0.48, 0.62, 0.76, 0.88];
const navTargets = [0, 0.14, 0.27, 0.41, 0.55, 0.69, 0.82, 0.95];

function getSectionIndex(p: number): number {
  for (let i = sectionThresholds.length - 1; i >= 0; i--) {
    if (p >= sectionThresholds[i]) return i;
  }
  return 0;
}

const GlassPanel = ({ children, className = "", interactive = true }: { children: React.ReactNode; className?: string; interactive?: boolean }) => (
  <div className={`bg-white/[0.05] backdrop-blur-[28px] border border-white/[0.08] shadow-[0_6px_32px_-8px_rgba(0,0,0,0.4)] rounded-2xl relative overflow-hidden group ${interactive ? 'glass-interactive' : 'transition-all duration-[800ms] ease-out'} ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
    <div className="relative z-10">{children}</div>
  </div>
);

const SideNav = ({ activeSection, onNavigate }: { activeSection: number; onNavigate: (idx: number) => void }) => (
  <motion.nav
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1.2, delay: 2.5, ease: [...cinematicEase] }}
    className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-4 pointer-events-auto"
  >
    {sections.map(({ id, label }) => {
      const isActive = activeSection === id;
      return (
        <button
          key={id}
          className="flex items-center gap-2 group cursor-pointer"
          data-testid={`nav-${label.toLowerCase()}`}
          onClick={() => onNavigate(id)}
        >
          <span className={`font-display text-[0.45rem] tracking-[0.3em] uppercase transition-all duration-[600ms] ease-out ${isActive ? 'text-primary opacity-100 translate-x-0' : 'text-foreground/25 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-foreground/50'}`}>
            {label}
          </span>
          <div className={`rounded-full transition-all duration-[600ms] ease-out ${isActive ? 'w-1.5 h-1.5 bg-primary shadow-[0_0_8px_rgba(0,255,136,0.4)]' : 'w-1 h-1 bg-foreground/15 group-hover:bg-foreground/30'}`} />
        </button>
      );
    })}
  </motion.nav>
);

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="fixed top-0 left-0 right-0 z-50 h-[1px] pointer-events-none">
    <motion.div className="h-full bg-gradient-to-r from-primary/70 via-secondary/50 to-primary/70" style={{ width: `${progress * 100}%` }} />
  </div>
);

const Signature = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 3, duration: 2 }}
    className="fixed bottom-5 left-7 z-50 hidden lg:flex items-center gap-2.5 pointer-events-none select-none"
  >
    <div className="w-4 h-[1px] bg-foreground/[0.12]" />
    <span className="text-foreground/[0.2] text-[0.5rem] font-display tracking-[0.35em] uppercase">Crafted by Amit Singh</span>
  </motion.div>
);

const SectionTag = ({ index, label, align = "left" }: { index: string; label: string; align?: "left" | "right" | "center" }) => (
  <motion.div variants={childVariants} className={`flex items-center gap-3 mb-4 ${align === 'right' ? 'justify-end' : align === 'center' ? 'justify-center' : ''}`}>
    {align !== 'right' && <div className="w-6 h-[1px] bg-foreground/20" />}
    <span className="font-display text-[0.5rem] font-bold text-foreground/40 tracking-[0.4em] uppercase">{index} / {label}</span>
    {align !== 'left' && <div className="w-6 h-[1px] bg-foreground/20" />}
  </motion.div>
);

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: [...luxuryEase], staggerChildren: 0.07 }
  },
  exit: {
    opacity: 0, y: -16,
    transition: { duration: 0.35, ease: [...smoothEase] }
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [...luxuryEase] } },
};

function SkillIconTile({ skill, index }: { skill: { name: string; category: string }; index: number }) {
  const [clicked, setClicked] = useState(false);
  const animIdx = index % playfulAnimations.length;
  const anim = playfulAnimations[animIdx];
  const IconComp = skillIcons[skill.name];

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    setTimeout(() => setClicked(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.06 + index * 0.04, ease: [...luxuryEase] }}
      className="flex flex-col items-center gap-1.5 cursor-pointer group"
      onClick={handleClick}
      data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
    >
      <motion.div
        animate={clicked ? anim : {}}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className={`w-10 h-10 p-2 rounded-xl border transition-all duration-[400ms] ${
          clicked
            ? 'bg-white/[0.12] border-primary/40 shadow-[0_0_16px_-2px_rgba(0,255,136,0.2)]'
            : 'bg-white/[0.05] border-white/[0.08] group-hover:bg-white/[0.1] group-hover:border-white/[0.15] group-hover:shadow-[0_2px_12px_-3px_rgba(0,0,0,0.2)]'
        }`}
      >
        {IconComp && <IconComp />}
      </motion.div>
      <span className={`text-[0.55rem] font-medium tracking-wide text-center leading-tight transition-colors duration-[400ms] ${
        clicked ? 'text-foreground/90' : 'text-foreground/55 group-hover:text-foreground/78'
      }`}>
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function Overlay() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const animatingRef = useRef(false);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current || animatingRef.current) return;
    const el = scrollRef.current;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) return;
    const p = el.scrollTop / scrollable;
    setProgress(p);
    setScrollProgress(p);
    setActiveSection(getSectionIndex(p));
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const navigateTo = useCallback((sectionIdx: number) => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const scrollable = el.scrollHeight - el.clientHeight;
    const targetScroll = navTargets[sectionIdx] * scrollable;
    animatingRef.current = true;
    el.scrollTo({ top: targetScroll, behavior: 'smooth' });
    setTimeout(() => { animatingRef.current = false; handleScroll(); }, 1400);
  }, [handleScroll]);

  return (
    <>
      <ProgressBar progress={progress} />
      <SideNav activeSection={activeSection} onNavigate={navigateTo} />
      <Signature />

      <div ref={scrollRef} className="absolute inset-0 z-10 overflow-y-auto pointer-events-auto" style={{ scrollBehavior: 'auto' }}>
        <div className="relative" style={{ height: '800vh' }}>
          <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none">
            <div className="w-full max-w-4xl mx-auto px-8 md:px-12 pointer-events-auto">

              <AnimatePresence mode="wait">

                {activeSection === 0 && (
                  <motion.div key="hero" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
                    <motion.div variants={childVariants} className="mb-4">
                      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/25 bg-primary/[0.08]" data-testid="badge-status">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_5px_rgba(0,255,136,0.5)] animate-pulse" />
                        <span className="text-primary text-[0.6rem] font-semibold tracking-[0.25em] uppercase">Open for Collaboration</span>
                      </div>
                    </motion.div>

                    <motion.div variants={childVariants} className="mb-2">
                      <h1 className="text-[clamp(2.8rem,7vw,7rem)] font-black leading-[0.9] tracking-[-0.04em]" data-testid="heading-name">
                        <span className="block text-foreground">AMIT</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/20">SINGH</span>
                      </h1>
                    </motion.div>

                    <motion.div variants={childVariants} className="mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />
                        <h2 className="text-xs md:text-sm text-foreground/65 font-display font-medium tracking-[0.35em] uppercase" data-testid="heading-title">Full-Stack Developer</h2>
                      </div>
                    </motion.div>

                    <motion.div variants={childVariants} className="mb-6">
                      <p className="text-foreground/65 text-[0.85rem] leading-relaxed max-w-sm tracking-wide">
                        Building high-craft digital experiences at the intersection of engineering and design.
                      </p>
                    </motion.div>

                    <motion.div variants={childVariants} className="flex items-center gap-3">
                      <a href="https://github.com/iamitsinghchouhan" target="_blank" rel="noreferrer" className="btn-glow group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.1] hover:border-white/[0.18] hover:bg-white/[0.1]" data-testid="link-github">
                        <Github className="w-4 h-4 text-foreground/55 group-hover:text-foreground/90 transition-colors duration-[600ms]" />
                        <span className="text-foreground/55 text-[0.6rem] font-medium tracking-[0.2em] uppercase group-hover:text-foreground/80 transition-colors duration-[600ms]">GitHub</span>
                      </a>
                      <a href="https://www.linkedin.com/in/theamitchouhan/" target="_blank" rel="noreferrer" className="btn-glow group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.1] hover:border-white/[0.18] hover:bg-white/[0.1]" data-testid="link-linkedin">
                        <Linkedin className="w-4 h-4 text-foreground/55 group-hover:text-foreground/90 transition-colors duration-[600ms]" />
                        <span className="text-foreground/55 text-[0.6rem] font-medium tracking-[0.2em] uppercase group-hover:text-foreground/80 transition-colors duration-[600ms]">LinkedIn</span>
                      </a>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 3.5, duration: 2 }}
                      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5"
                    >
                      <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-foreground/15 to-foreground/6" />
                      <span className="text-foreground/22 text-[0.5rem] font-display tracking-[0.5em] uppercase">Scroll</span>
                      <ChevronDown className="w-2.5 h-2.5 text-foreground/22 animate-bounce" />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 5, duration: 2.5 }}
                      className="absolute bottom-10 right-0 hidden lg:flex items-center gap-2 pointer-events-none"
                    >
                      <MousePointer2 className="w-2.5 h-2.5 text-foreground/[0.15]" />
                      <span className="text-foreground/[0.15] text-[0.45rem] font-display tracking-[0.3em] uppercase">Move mouse to explore</span>
                    </motion.div>
                  </motion.div>
                )}

                {activeSection === 1 && (
                  <motion.div key="about" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-md">
                    <SectionTag index="01" label="About" />
                    <GlassPanel className="p-5 md:p-7">
                      <motion.div variants={childVariants} className="mb-4">
                        <h3 className="text-lg md:text-xl font-display font-bold text-foreground/92 tracking-[0.04em] leading-tight">
                          I build interfaces that<br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/70 to-primary/35">feel alive.</span>
                        </h3>
                      </motion.div>
                      <motion.div variants={childVariants}>
                        <p className="text-foreground/78 leading-[1.75] text-[0.82rem] mb-3" data-testid="text-about">
                          Technical support and development professional with experience in troubleshooting platform-level issues, data queries, and building full-stack web applications.
                        </p>
                        <p className="text-foreground/58 leading-[1.75] text-[0.82rem]">
                          Strong working knowledge of SQL, Python, and JavaScript. Skilled in cross-functional coordination, incident resolution, and structured root cause analysis.
                        </p>
                      </motion.div>

                      <motion.div variants={childVariants} className="mt-5 grid grid-cols-3 gap-2">
                        {proofStats.map(({ value, label }) => (
                          <div key={label} className="text-center py-2 px-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                            <div className="text-base font-display font-bold text-foreground/82 tracking-wide">{value}</div>
                            <div className="text-[0.5rem] text-foreground/48 font-light tracking-[0.12em] uppercase mt-0.5">{label}</div>
                          </div>
                        ))}
                      </motion.div>

                      <motion.div variants={childVariants} className="mt-4 pt-3 border-t border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 shadow-[0_0_5px_rgba(52,211,153,0.4)] animate-pulse" />
                          <span className="text-[0.6rem] font-medium text-emerald-400/70 tracking-[0.18em] uppercase">Open to Collaborate</span>
                        </div>
                      </motion.div>
                    </GlassPanel>
                  </motion.div>
                )}

                {activeSection === 2 && (
                  <motion.div key="work" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-md ml-auto">
                    <SectionTag index="02" label="Selected Work" align="right" />
                    <div className="space-y-2">
                      {selectedWork.map((project, i) => (
                        <motion.div key={project.title} variants={childVariants}>
                          <GlassPanel className="p-4 md:p-5 cursor-default">
                            <div className="flex items-center gap-2 mb-1.5">
                              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: project.accent }} />
                              <h4 className="font-display text-[0.82rem] font-bold text-foreground/90 tracking-[0.05em]" data-testid={`work-title-${i}`}>{project.title}</h4>
                              <span className="text-foreground/38 text-[0.5rem] tracking-wider ml-auto shrink-0">{project.year}</span>
                            </div>
                            <p className="text-foreground/68 text-[0.75rem] leading-[1.6] mb-2.5 pl-4">{project.desc}</p>
                            <div className="pl-4 flex items-center gap-1.5 flex-wrap">
                              {project.tags.map(tag => (
                                <span key={tag} className="text-[0.48rem] font-medium tracking-[0.15em] uppercase px-2 py-0.5 rounded-full border border-white/[0.08] text-foreground/55 bg-white/[0.05]">{tag}</span>
                              ))}
                              {'link' in project && (project as any).link && (
                                <a href={(project as any).link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[0.48rem] font-medium tracking-[0.12em] uppercase text-primary/70 hover:text-primary transition-colors duration-300" data-testid={`work-link-${i}`}>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                  Live
                                </a>
                              )}
                              <span className="text-[0.48rem] font-display font-bold tracking-[0.1em] uppercase ml-auto" style={{ color: project.accent }}>{project.role}</span>
                            </div>
                          </GlassPanel>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeSection === 3 && (
                  <motion.div key="skills" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-md">
                    <SectionTag index="03" label="Stack" />
                    <GlassPanel className="p-5 md:p-7">
                      <motion.div variants={childVariants} className="mb-5">
                        <h3 className="text-lg md:text-xl font-display font-bold text-foreground/92 tracking-[0.04em] leading-tight">
                          Tools I think in.
                        </h3>
                        <p className="text-foreground/50 text-[0.75rem] font-light mt-1 tracking-wide">Tap any icon to play with it.</p>
                      </motion.div>
                      <motion.div variants={childVariants}>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-5">
                          {skills.map((skill, index) => (
                            <SkillIconTile key={skill.name} skill={skill} index={index} />
                          ))}
                        </div>
                      </motion.div>
                      <motion.div variants={childVariants} className="grid grid-cols-3 gap-1.5">
                        {[
                          { icon: Layers, label: 'Frontend', desc: 'Components' },
                          { icon: Terminal, label: 'Backend', desc: 'APIs & data' },
                          { icon: Zap, label: 'Creative', desc: '3D & motion' },
                        ].map(({ icon: Icon, label, desc }) => (
                          <div key={label} className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-center group/c hover:border-white/[0.1] transition-all duration-[600ms]">
                            <Icon className="w-3.5 h-3.5 text-foreground/25 mx-auto mb-1 group-hover/c:text-primary/60 transition-colors duration-[600ms]" />
                            <div className="text-[0.5rem] font-display font-bold text-foreground/58 tracking-[0.15em] uppercase">{label}</div>
                            <div className="text-[0.45rem] text-foreground/35 font-light">{desc}</div>
                          </div>
                        ))}
                      </motion.div>
                    </GlassPanel>
                  </motion.div>
                )}

                {activeSection === 4 && (
                  <motion.div key="lab" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-sm ml-auto">
                    <SectionTag index="04" label="Lab" align="right" />
                    <GlassPanel className="p-5 md:p-7">
                      <motion.div variants={childVariants} className="mb-4">
                        <h3 className="text-lg md:text-xl font-display font-bold text-foreground/92 tracking-[0.04em] leading-tight text-right">
                          Where I break things<br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-secondary/65 to-secondary/30">on purpose.</span>
                        </h3>
                      </motion.div>
                      <div className="space-y-1.5">
                        {labExperiments.map((exp, i) => (
                          <motion.div
                            key={exp.title}
                            variants={childVariants}
                            className="group/exp flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] hover:bg-white/[0.08] transition-all duration-[600ms] ease-out cursor-default"
                            data-testid={`lab-${i}`}
                          >
                            <div className="p-1.5 rounded-md border border-white/[0.08]">
                              <exp.icon className="w-3.5 h-3.5" style={{ color: exp.color }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-[0.72rem] font-display font-bold text-foreground/75 tracking-[0.06em] group-hover/exp:text-foreground/92 transition-colors duration-[600ms]">{exp.title}</h4>
                              <p className="text-[0.6rem] text-foreground/48 font-light leading-snug">{exp.desc}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </GlassPanel>
                  </motion.div>
                )}

                {activeSection === 5 && (
                  <motion.div key="journey" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-md mx-auto">
                    <SectionTag index="05" label="Journey" align="center" />
                    <div className="relative">
                      <div className="absolute left-[18px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-primary/20 via-foreground/10 to-transparent" />
                      <div className="space-y-3">
                        {journeyItems.map((item, i) => (
                          <motion.div
                            key={i}
                            variants={childVariants}
                            className="flex gap-4 group/j cursor-default"
                            data-testid={`journey-${i}`}
                          >
                            <div className="relative shrink-0 z-10">
                              <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center group-hover/j:border-white/[0.15] transition-all duration-[600ms]">
                                <item.icon className="w-4 h-4 transition-colors duration-[600ms]" style={{ color: item.accent }} />
                              </div>
                            </div>
                            <GlassPanel className="flex-1 p-4 md:p-5" interactive={true}>
                              <div className="flex items-baseline gap-2 mb-1.5">
                                <span className="text-[0.55rem] font-display font-bold tracking-[0.15em] uppercase" style={{ color: item.accent }}>{item.year}</span>
                              </div>
                              <h4 className="text-[0.82rem] font-display font-bold text-foreground/88 tracking-[0.04em] mb-1">{item.title}</h4>
                              <p className="text-[0.72rem] text-foreground/60 font-light leading-[1.6]">{item.desc}</p>
                            </GlassPanel>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeSection === 6 && (
                  <motion.div key="exploring" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-sm">
                    <SectionTag index="06" label="Exploring" />
                    <GlassPanel className="p-5 md:p-7">
                      <motion.div variants={childVariants} className="mb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <Compass className="w-4 h-4 text-primary/45" />
                          <h3 className="text-lg md:text-xl font-display font-bold text-foreground/92 tracking-[0.04em]">
                            On my radar.
                          </h3>
                        </div>
                        <p className="text-foreground/42 text-[0.72rem] font-light tracking-wide pl-6">Technologies I'm investing time in.</p>
                      </motion.div>
                      <div className="space-y-3.5">
                        {exploringItems.map((item, i) => (
                          <motion.div key={item.name} variants={childVariants} data-testid={`exploring-${i}`}>
                            <div className="flex items-baseline justify-between mb-1.5">
                              <div className="flex items-baseline gap-2">
                                <span className="text-[0.75rem] font-display font-bold text-foreground/75 tracking-[0.06em]">{item.name}</span>
                                <span className="text-[0.52rem] text-foreground/42 font-light tracking-wide">{item.desc}</span>
                              </div>
                              <span className="text-[0.48rem] font-display font-bold text-foreground/32 tracking-wider tabular-nums">{item.progress}%</span>
                            </div>
                            <div className="h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary/22"
                                initial={{ width: 0 }}
                                animate={{ width: `${item.progress}%` }}
                                transition={{ duration: 1.0, delay: 0.15 + i * 0.08, ease: [...luxuryEase] }}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </GlassPanel>
                  </motion.div>
                )}

                {activeSection === 7 && (
                  <motion.div key="contact" variants={sectionVariants} initial="hidden" animate="visible" exit="exit" className="max-w-xs mx-auto text-center">
                    <SectionTag index="07" label="Connect" align="center" />

                    <motion.div variants={childVariants} className="mb-3">
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground/92 tracking-[0.03em] leading-[1.1]">
                        Let's build<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-foreground/60 to-secondary">something great.</span>
                      </h3>
                    </motion.div>

                    <motion.div variants={childVariants} className="mb-6">
                      <p className="text-foreground/58 text-[0.8rem] font-light leading-relaxed max-w-xs mx-auto">
                        Whether it's a product, a collaboration, or a conversation — I'd love to hear from you.
                      </p>
                    </motion.div>

                    <motion.div variants={childVariants}>
                      <a
                        href="mailto:amitschouhan118@gmail.com"
                        className="group inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-primary/[0.1] border border-primary/22 hover:bg-primary/18 hover:border-primary/35 text-foreground/88 font-display font-bold text-[0.7rem] tracking-[0.15em] uppercase transition-all duration-[600ms] ease-out hover:-translate-y-0.5"
                        data-testid="link-contact"
                      >
                        <Mail className="w-3.5 h-3.5 text-primary/65 group-hover:text-primary transition-colors duration-[600ms]" />
                        Get in Touch
                        <ArrowRight className="w-3.5 h-3.5 text-primary/35 group-hover:text-primary/75 group-hover:translate-x-0.5 transition-all duration-[600ms] ease-out" />
                      </a>
                    </motion.div>

                    <motion.div variants={childVariants} className="mt-3">
                      <a href="mailto:amitschouhan118@gmail.com" className="text-foreground/45 text-[0.65rem] font-light tracking-wide hover:text-foreground/70 transition-colors duration-[600ms]" data-testid="text-email">
                        amitschouhan118@gmail.com
                      </a>
                    </motion.div>

                    <motion.div variants={childVariants} className="mt-2">
                      <div className="flex items-center justify-center gap-1.5">
                        <Clock className="w-2.5 h-2.5 text-foreground/[0.18]" />
                        <span className="text-foreground/[0.18] text-[0.5rem] font-light tracking-[0.18em] uppercase">Usually responds within 24 hours</span>
                      </div>
                    </motion.div>

                    <motion.div variants={childVariants} className="mt-4">
                      <p className="text-foreground/18 text-[0.5rem] tracking-[0.2em] uppercase mb-2.5">or find me on</p>
                      <div className="flex gap-2 justify-center">
                        <a href="https://github.com/iamitsinghchouhan" target="_blank" rel="noreferrer" className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.1] transition-all duration-[600ms] ease-out" data-testid="link-github-contact">
                          <Github className="w-3 h-3 text-foreground/42 group-hover:text-foreground/72 transition-colors duration-[600ms]" />
                          <span className="text-foreground/42 text-[0.52rem] font-medium tracking-[0.12em] uppercase group-hover:text-foreground/62 transition-colors duration-[600ms]">GitHub</span>
                          <ArrowUpRight className="w-2 h-2 text-foreground/18 group-hover:text-foreground/40 transition-colors duration-[600ms]" />
                        </a>
                        <a href="https://www.linkedin.com/in/theamitchouhan/" target="_blank" rel="noreferrer" className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.1] transition-all duration-[600ms] ease-out" data-testid="link-linkedin-contact">
                          <Linkedin className="w-3 h-3 text-foreground/42 group-hover:text-foreground/72 transition-colors duration-[600ms]" />
                          <span className="text-foreground/42 text-[0.52rem] font-medium tracking-[0.12em] uppercase group-hover:text-foreground/62 transition-colors duration-[600ms]">LinkedIn</span>
                          <ArrowUpRight className="w-2 h-2 text-foreground/18 group-hover:text-foreground/40 transition-colors duration-[600ms]" />
                        </a>
                      </div>
                    </motion.div>

                    <motion.div variants={childVariants} className="mt-8 pt-4 border-t border-white/[0.06]">
                      <div className="flex items-center justify-center gap-2">
                        <Code2 className="w-2.5 h-2.5 text-foreground/12" />
                        <span className="text-foreground/12 text-[0.45rem] font-display tracking-[0.35em] uppercase">Designed & Built by Amit Singh</span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
