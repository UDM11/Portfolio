import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  ExternalLink,
  MapPin,
  Copy,
  RefreshCw,
  X,
  Check,
  MessageSquare,
  Globe,
  Clock,
  Calendar,
  GraduationCap,
  Sparkles,
  Code,
  Layers,
  Database,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useState, useEffect, useRef, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { GlowCard } from "@/components/ui/GlowCard";
import { SEO } from "@/components/SEO";

const EASE = [0.23, 1, 0.32, 1] as const;

const stats = [
  { value: "10+", label: "Projects shipped", details: "Full-stack apps, APIs, and AI integrations" },
  { value: "2+", label: "Years experience", details: "Production frontend and Python backend" },
  { value: "50+", label: "Features built", details: "Across client and personal projects" },
  { value: "UTC+5:45", label: "Based in Kathmandu", details: "Available for remote roles worldwide" },
];

const skillGroups = [
  {
    title: "Frontend",
    color: "text-primary",
    items: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 88 },
    ],
  },
  {
    title: "Backend",
    color: "text-accent",
    items: [
      { name: "FastAPI", level: 90 },
      { name: "Node.js & Express", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "Supabase", level: 88 },
      { name: "RESTful APIs", level: 95 },
    ],
  },
  {
    title: "AI & Automation",
    color: "text-primary",
    items: [
      { name: "OpenAI API", level: 90 },
      { name: "LangChain", level: 85 },
      { name: "RAG Systems", level: 82 },
      { name: "AI Agents", level: 80 },
      { name: "WhatsApp Automation", level: 92 },
    ],
  },
  {
    title: "Cloud & DevOps",
    color: "text-accent",
    items: [
      { name: "Docker", level: 78 },
      { name: "Git & GitHub", level: 90 },
      { name: "Linux", level: 80 },
      { name: "AWS", level: 72 },
      { name: "Vercel & Render", level: 88 },
    ],
  },
];

const featuredProjects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with Stripe payments, inventory management, and admin dashboard.",
    image: "/placeholder.svg",
    tech: ["React", "FastAPI", "PostgreSQL", "Stripe"],
    category: "E-Commerce",
    status: "Live",
  },
  {
    title: "AI Customer Support Bot",
    description: "WhatsApp-integrated LLM chatbot with RAG, multi-language support, and ticket escalation.",
    image: "/placeholder.svg",
    tech: ["LangChain", "OpenAI", "Twilio", "Supabase"],
    category: "AI & Automation",
    status: "Production",
  },
  {
    title: "SaaS Analytics Dashboard",
    description: "Real-time analytics dashboard with data visualization, user management, and export reports.",
    image: "/placeholder.svg",
    tech: ["Next.js", "Python", "Recharts", "PostgreSQL"],
    category: "SaaS",
    status: "Beta",
  },
];

// Interactive Terminal Hero
const DeveloperTerminal = () => {
  const [activeTab, setActiveTab] = useState<"json" | "sh">("json");
  const [shLogs, setShLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [shLogs]);

  const runShScript = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);
    setShLogs(["$ npm run diagnostics"]);

    const logs = [
      "Checking environment variables... OK",
      "Supabase PostgreSQL connection... OK",
      "FastAPI backend health... OK",
      "React frontend build... OK",
      "AI agent workflows... OK",
      "All systems operational.",
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setShLogs((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setIsRunning(false);
        }
      }, (index + 1) * 300);
    });
  }, [isRunning]);

  useEffect(() => {
    if (activeTab === "sh" && shLogs.length === 0) {
      runShScript();
    }
  }, [activeTab, shLogs.length, runShScript]);

  return (
    <div className="group relative rounded-2xl border border-border bg-[#0b0d14] text-[#eef0f5] shadow-[0_20px_40px_-10px_rgba(11,13,20,0.35)] overflow-hidden w-full transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(99,102,241,0.25),0_24px_48px_-20px_rgba(99,102,241,0.15)]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#11141c]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8]">
          <Terminal className="w-3.5 h-3.5 text-[#7a8296]" strokeWidth={1.5} />
          <span>umesh_darlami ~ zsh</span>
        </div>
        <div className="w-10" />
      </div>

      <div className="flex border-b border-white/10 bg-[#0e1118] text-xs font-mono">
        <button
          type="button"
          onClick={() => setActiveTab("json")}
          className={`flex items-center gap-2 px-4 py-2 border-r border-white/10 transition-colors duration-200 ${
            activeTab === "json"
              ? "bg-[#0b0d14] text-[#eef0f5] border-t-2 border-t-indigo-400"
              : "text-[#7a8296] hover:text-[#a3a9b8]"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>developer.json</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("sh");
            if (!isRunning) runShScript();
          }}
          className={`flex items-center gap-2 px-4 py-2 border-r border-white/10 transition-colors duration-200 ${
            activeTab === "sh"
              ? "bg-[#0b0d14] text-[#eef0f5] border-t-2 border-t-emerald-400"
              : "text-[#7a8296] hover:text-[#a3a9b8]"
          }`}
        >
          <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>diagnostics.sh</span>
        </button>
      </div>

      <div ref={terminalRef} className="p-5 h-[220px] overflow-y-auto font-mono text-xs leading-relaxed text-left">
        {activeTab === "json" ? (
          <pre className="text-[#eef0f5]/90 whitespace-pre-wrap select-all">
            {`{
  "name": "Umesh Darlami",
  "role": "Full-Stack Developer",
  "location": "Kathmandu, Nepal",
  "stack": [
    "React / TypeScript",
    "FastAPI / PostgreSQL",
    "AI Agents / LLMs",
    "WhatsApp Automation"
  ]
}`}
          </pre>
        ) : (
          <div className="space-y-1">
            {shLogs.map((log, index) => {
              let colorClass = "text-[#a3a9b8]";
              if (log.startsWith("$")) colorClass = "text-[#818cf8]";
              else if (log.includes("OK") || log.includes("operational"))
                colorClass = "text-[#4ade80]";
              else if (log.includes("...")) colorClass = "text-[#eef0f5]";

              return (
                <div key={index} className={colorClass}>
                  {log}
                </div>
              );
            })}
            {!isRunning && (
              <button
                type="button"
                onClick={runShScript}
                className="mt-3 text-xs inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1a1e28] border border-white/10 hover:bg-[#232836] text-[#eef0f5] transition-colors duration-200"
              >
                <RefreshCw className="w-3 h-3" strokeWidth={1.5} />
                <span>Rerun diagnostics</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 bg-[#11141c] font-mono text-[11px] text-[#7a8296]">
        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span>{activeTab === "json" ? "JSON" : "ZSH"}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#a3a9b8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
          <span>Online</span>
        </div>
      </div>
    </div>
  );
};

// CV Hub Modal
const CVHubModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("darlamiumesh123@gmail.com");
    setCopied(true);
    toast({
      title: "Email copied",
      description: "darlamiumesh123@gmail.com copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/25 backdrop-blur-[4px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="bg-card border border-border rounded-2xl p-7 max-w-md w-full shadow-[0_24px_48px_-12px_rgba(0,0,0,0.15)] relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground mb-2">
                  Curriculum Vitae
                </p>
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  Umesh Darlami Magar
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Full-Stack Developer & Software Engineer
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg w-9 h-9 flex items-center justify-center border border-border bg-background hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Experience</span>
                </div>
                <p className="text-xs text-muted-foreground">2+ years</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Education</span>
                </div>
                <p className="text-xs text-muted-foreground">BCSIT Student</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <MapPin className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Location</span>
                </div>
                <p className="text-xs text-muted-foreground">Kathmandu, Nepal</p>
              </div>
              <div className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Availability</span>
                </div>
                <p className="text-xs text-muted-foreground">Open to roles</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                Core Competencies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "React & Next.js",
                  "TypeScript",
                  "FastAPI (Python)",
                  "Node.js & Express",
                  "Supabase & PostgreSQL",
                  "AI Agents & Chatbots",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs bg-background border border-border inline-flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 text-emerald-500" strokeWidth={1.75} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-border/50">
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => {
                    toast({
                      title: "Resume Requested",
                      description: "Opening Gmail draft to request your latest CV.",
                    });
                    setTimeout(() => {
                      window.open(
                        "https://mail.google.com/mail/?view=cm&fs=1&to=darlamiumesh123@gmail.com&su=Request%20for%20Resume%20-%20Umesh%20Darlami",
                        "_blank"
                      );
                    }, 800);
                  }}
                  className="flex-1 h-11 rounded-xl gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>Request Latest CV</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="h-11 rounded-xl gap-2 border-border bg-background hover:bg-secondary text-sm font-medium"
                >
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                  <span>{copied ? "Copied" : "Copy Email"}</span>
                </Button>
              </div>

              <div className="flex items-center justify-between gap-4 px-3 py-3 rounded-xl bg-secondary/50 border border-border/50 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Prefer direct chat</span>
                </div>
                <a
                  href="https://wa.me/9779863755744?text=Hi%20Umesh!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Home = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    document.body.style.overflow = showResumeModal ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showResumeModal]);

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Umesh Darlami Magar",
      alternateName: "Umesh Darlami",
      jobTitle: "Full-Stack Developer & Software Engineer",
      url: "https://umeshdarlami.com.np/",
      image: "https://umeshdarlami.com.np/profile.png",
      sameAs: [
        "https://github.com/UDM11",
        "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
      ],
      description:
        "Full-stack developer, software engineer, and BCSIT student based in Kathmandu, Nepal. Specializing in React, FastAPI, and custom AI agent integrations.",
      knowsAbout: [
        "Software Engineering",
        "Full-stack Web Development",
        "React",
        "Python",
        "FastAPI",
        "Generative AI",
        "Artificial Intelligence Chatbots",
        "Supabase",
        "PostgreSQL",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Liberty College",
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Umesh Darlami - Full-Stack Developer & Software Engineer"
        description="Official portfolio of Umesh Darlami, a full-stack developer based in Kathmandu, Nepal. Specializing in React, FastAPI, LLM integrations, and custom AI chatbots."
        keywords="Umesh Darlami, Full-Stack Developer, Software Engineer, Nepal Developer, React Developer, FastAPI, AI Integration, WhatsApp Chatbot Developer"
        schema={homeSchema}
      />
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(50rem_30rem_at_80%_10%,black,transparent)]"
          />
          <div className="absolute inset-x-0 top-0 h-[40rem] ambient-glow" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Left: Copy + Actions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-mono text-muted-foreground shadow-soft">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-[pulse-soft_2s_infinite] rounded-full bg-emerald-500/40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>Available for freelance & full-time roles · Kathmandu</span>
                </div>

                <div className="space-y-4">
                  <h1 className="text-5xl font-display font-bold tracking-[-0.03em] leading-[1.05] text-foreground sm:text-[64px] lg:text-[72px]">
                    Building digital products with{" "}
                    <span className="text-gradient">React, FastAPI, and AI.</span>
                  </h1>
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
                    I'm Umesh Darlami, a full-stack developer and BCSIT student crafting scalable web
                    applications, robust APIs, and intelligent AI workflows from Kathmandu, Nepal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    size="lg"
                    className="h-12 px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2 shadow-glow"
                    asChild
                  >
                    <Link to="/projects">
                      <span>Explore Work</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-6 rounded-xl border-border bg-card hover:bg-secondary text-foreground text-sm font-medium gap-2"
                    onClick={() => setShowResumeModal(true)}
                  >
                    <Download className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Resume / CV</span>
                  </Button>
                </div>

                <div className="flex items-center gap-2 pt-3">
                  {[
                    { icon: Github, href: "https://github.com/UDM11", label: "GitHub" },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
                      label: "LinkedIn",
                    },
                    { icon: Mail, href: "mailto:darlamiumesh123@gmail.com", label: "Email" },
                  ].map((social) => {
                    const SocialIcon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="card-lift w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300"
                      >
                        <SocialIcon className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Right: Portrait + Terminal */}
              <div className="lg:col-span-5 space-y-4">
                <div className="card-lift flex items-center gap-4 p-4 rounded-2xl border border-border bg-card shadow-soft">
                  <img
                    src="/profile.png"
                    alt="Umesh Darlami"
                    className="w-16 h-16 rounded-xl object-cover border border-border shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      Umesh Darlami Magar
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      Full-Stack & AI Integration Developer
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                      github.com/UDM11
                    </p>
                  </div>
                </div>

                <DeveloperTerminal />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-background/50 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <StatCard
                    key={stat.label}
                    value={stat.value}
                    label={stat.label}
                    details={stat.details}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Featured Work"
              title="Selected Projects"
              description="A curated selection of recent projects spanning web applications, APIs, and AI integrations."
              className="mb-14 text-center"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <Card key={project.title} className="group hover:border-primary/40">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                      <Badge variant="ghost" className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="secondary" className="text-[10px]">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground">View Case Study</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth={1.5} />
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="bg-secondary/30 py-24 border-y border-border/50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Technical Expertise"
              title="Skills & Tools"
              description="Technologies I use to build scalable, maintainable software."
              className="mb-14 text-center"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {skillGroups.map((group) => (
                <Card key={group.title} className="p-8 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <CardTitle className="text-lg">{group.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-4">
                    {group.items.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-foreground">{skill.name}</span>
                          <span className="text-xs font-mono text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} variant="default" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <GlowCard className="text-center">
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground mb-4">
                Ready to build something amazing?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto">
                I'm available for freelance projects, full-time roles, and collaborations. Let's discuss
                your next web application, API, or AI integration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2 shadow-glow"
                  asChild
                >
                  <Link to="/contact">
                    <span>Start a Conversation</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 rounded-xl border-border bg-card hover:bg-secondary text-foreground text-sm font-medium gap-2"
                  onClick={() => setShowResumeModal(true)}
                >
                  <Download className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>View Resume</span>
                </Button>
              </div>
            </GlowCard>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />

      <CVHubModal
        isOpen={showResumeModal}
        onClose={() => setShowResumeModal(false)}
      />
    </div>
  );
};

export default Home;
