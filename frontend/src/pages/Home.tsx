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
  Calendar,
  MapPin,
  Copy,
  RefreshCw,
  X,
  Check,
  MessageSquare,
  Globe,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import SEO from "@/components/SEO";

const EASE = [0.22, 1, 0.36, 1] as const;

// Interactive Developer Console (Hero focal moment)
const DeveloperConsole = () => {
  const [activeTab, setActiveTab] = useState<"json" | "sh">("json");
  const [shLogs, setShLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [shLogs]);

  const runShScript = () => {
    if (isRunning) return;
    setIsRunning(true);
    setShLogs(["$ npm run check-stack"]);

    const logs = [
      "Initializing diagnostics...",
      "Supabase PostgreSQL client ... OK",
      "FastAPI + OpenAI RAG endpoint ... OK",
      "Active modules:",
      "  - React / Next.js (UI architecture)",
      "  - FastAPI / PostgreSQL (REST APIs)",
      "  - LangChain / WhatsApp bots (automation)",
      "Status: ready",
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setShLogs((prev) => [...prev, log]);
        if (index === logs.length - 1) {
          setIsRunning(false);
        }
      }, (index + 1) * 280);
    });
  };

  useEffect(() => {
    if (activeTab === "sh" && shLogs.length === 0) {
      runShScript();
    }
  }, [activeTab]);

  return (
    <div className="rounded-2xl border border-[#1e2433] bg-[#0b0d14] text-[#eef0f5] shadow-[0_12px_32px_rgba(11,13,20,0.14)] overflow-hidden w-full">
      {/* Window bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#11141c]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8]">
          <Terminal className="w-3.5 h-3.5 text-[#7a8296]" strokeWidth={1.5} />
          <span>umesh_darlami ~ zsh</span>
        </div>
        <div className="w-10" />
      </div>

      {/* File tabs */}
      <div className="flex border-b border-white/[0.08] bg-[#0e1118] text-xs font-mono">
        <button
          type="button"
          onClick={() => setActiveTab("json")}
          className={`flex items-center gap-2 px-4 py-2 border-r border-white/[0.08] transition-colors duration-150 ${
            activeTab === "json"
              ? "bg-[#0b0d14] text-[#eef0f5] border-t-2 border-t-[#38bdf8]"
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
          className={`flex items-center gap-2 px-4 py-2 border-r border-white/[0.08] transition-colors duration-150 ${
            activeTab === "sh"
              ? "bg-[#0b0d14] text-[#eef0f5] border-t-2 border-t-[#38bdf8]"
              : "text-[#7a8296] hover:text-[#a3a9b8]"
          }`}
        >
          <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>diagnostics.sh</span>
        </button>
      </div>

      {/* Console body */}
      <div
        ref={terminalRef}
        className="p-5 h-[240px] overflow-y-auto font-mono text-xs leading-relaxed text-left"
      >
        {activeTab === "json" ? (
          <pre className="text-[#eef0f5]/90 whitespace-pre-wrap select-all">
            {`{
  "name": `}
            <span className="text-[#4cc38a]">"Umesh Darlami"</span>
            {`,
  "role": `}
            <span className="text-[#4cc38a]">"Full-Stack Developer"</span>
            {`,
  "education": `}
            <span className="text-[#4cc38a]">"BCSIT, Liberty College"</span>
            {`,
  "location": `}
            <span className="text-[#4cc38a]">"Kathmandu, Nepal"</span>
            {`,
  "focus": [
    `}
            <span className="text-[#7dd3fc]">"React / Next.js"</span>
            {`,
    `}
            <span className="text-[#7dd3fc]">"FastAPI / PostgreSQL"</span>
            {`,
    `}
            <span className="text-[#7dd3fc]">"AI Agent Workflows"</span>
            {`,
    `}
            <span className="text-[#7dd3fc]">"WhatsApp Automation"</span>
            {`
  ]
}`}
          </pre>
        ) : (
          <div className="space-y-1">
            {shLogs.map((log, index) => {
              let colorClass = "text-[#a3a9b8]";
              if (log.startsWith("$")) colorClass = "text-[#7dd3fc]";
              else if (log.includes("OK") || log.includes("ready"))
                colorClass = "text-[#4cc38a]";
              else if (log.includes("  -")) colorClass = "text-[#eef0f5]";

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
                className="mt-3 text-xs inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a1e28] border border-white/10 hover:bg-[#232836] text-[#eef0f5] transition-colors duration-150"
              >
                <RefreshCw className="w-3 h-3" strokeWidth={1.5} />
                <span>Rerun diagnostics</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.08] bg-[#11141c] font-mono text-[11px] text-[#7a8296]">
        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span>{activeTab === "json" ? "JSON" : "ZSH"}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#a3a9b8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]" />
          <span>Online</span>
        </div>
      </div>
    </div>
  );
};

// Summary stats — factual portfolio figures, tabular numerals
const stats = [
  {
    number: "10+",
    label: "Projects shipped",
    details: "Full-stack web applications, REST APIs, and custom chatbots",
  },
  {
    number: "2+ yrs",
    label: "Engineering experience",
    details: "Production frontend, Python backend, and freelance delivery",
  },
  {
    number: "FastAPI + React",
    label: "Primary stack",
    details: "TypeScript, PostgreSQL, Supabase, and LangChain workflows",
  },
  {
    number: "UTC+5:45",
    label: "Kathmandu base",
    details: "Available for remote freelance and engineering roles",
  },
];

const StatsSection = () => {
  return (
    <section className="py-12 border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-xl border border-border bg-background flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">
                  {stat.label}
                </p>
                <div className="text-2xl font-medium tracking-tight text-foreground tabular-nums mb-2">
                  {stat.number}
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pt-3 border-t border-border">
                {stat.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Tech Stack Showcase
const techGroups = [
  {
    title: "Frontend architecture",
    description: "Responsive, accessible interfaces with strict type safety.",
    items: [
      { name: "React", level: "90%", desc: "Component architecture, hooks, state management" },
      { name: "Next.js", level: "85%", desc: "SSR, static generation, routing optimization" },
      { name: "TypeScript", level: "85%", desc: "Strict type safety, interfaces, generics" },
      { name: "Tailwind CSS", level: "95%", desc: "Utility-first layouts and design systems" },
      { name: "HTML & CSS", level: "95%", desc: "Semantic markup, flexbox/grid, responsive layout" },
      { name: "Framer Motion", level: "85%", desc: "UI transitions and layout animations" },
    ],
  },
  {
    title: "Backend & databases",
    description: "Structured APIs, authentication, and relational data models.",
    items: [
      { name: "FastAPI", level: "90%", desc: "Async Python APIs and Pydantic validation" },
      { name: "Node.js & Express", level: "85%", desc: "JavaScript runtime APIs and middleware" },
      { name: "PostgreSQL", level: "80%", desc: "Relational modeling, indexing, SQL queries" },
      { name: "Supabase", level: "85%", desc: "Postgres, storage buckets, auth, RLS" },
      { name: "MongoDB", level: "80%", desc: "Document storage and schema design" },
      { name: "RESTful APIs", level: "95%", desc: "Resource design, pagination, error handling" },
    ],
  },
  {
    title: "AI & automation",
    description: "Connecting language models to real workflows and messaging channels.",
    items: [
      { name: "OpenAI API", level: "90%", desc: "Tool calling, embeddings, structured output" },
      { name: "LangChain & LangGraph", level: "85%", desc: "Agent chains and stateful decision graphs" },
      { name: "RAG systems", level: "85%", desc: "Vector search and grounded context retrieval" },
      { name: "AI agents", level: "80%", desc: "Multi-step task execution and tool routing" },
      { name: "Custom chatbots", level: "90%", desc: "WhatsApp, web support, and booking assistants" },
      { name: "Twilio & Dialogflow", level: "80%", desc: "Messaging queues and NLP triggers" },
    ],
  },
  {
    title: "Cloud & tooling",
    description: "Containerized deployments, version control, and design handoff.",
    items: [
      { name: "Docker", level: "75%", desc: "Containerized builds and environment parity" },
      { name: "Git & GitHub", level: "90%", desc: "Branch workflows and CI/CD actions" },
      { name: "Linux", level: "80%", desc: "Shell tooling, services, server configuration" },
      { name: "AWS", level: "70%", desc: "Compute instances and S3 object storage" },
      { name: "Vercel & Render", level: "90%", desc: "Automated frontend and API deployments" },
      { name: "Figma", level: "85%", desc: "UI inspection, design tokens, vector assets" },
    ],
  },
];

const TechShowcase = () => {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            Technical stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-3">
            Technologies I work with
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Languages, frameworks, databases, and deployment tools used across recent production projects.
          </p>
        </div>

        <TooltipProvider delayDuration={150}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {techGroups.map((group) => (
              <div
                key={group.title}
                className="p-6 rounded-xl border border-border bg-card flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                <div>
                  <h3 className="text-base font-medium text-foreground mb-1">
                    {group.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <Tooltip key={tech.name}>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border bg-background hover:bg-secondary text-foreground transition-colors duration-150 inline-flex items-center gap-1.5"
                          >
                            <span>{tech.name}</span>
                            <span className="text-[11px] text-muted-foreground font-mono tabular-nums">
                              {tech.level}
                            </span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs border border-border bg-card text-foreground p-3 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                          <div className="space-y-1">
                            <p className="font-medium text-xs text-foreground">
                              {tech.name} · {tech.level}
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {tech.desc}
                            </p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </section>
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

  const handleDownload = () => {
    toast({
      title: "Opening email request",
      description:
        "Umesh's latest resume is shared directly on request. Opening Gmail draft.",
    });
    setTimeout(() => {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=darlamiumesh123@gmail.com&su=Request%20for%20Resume%20-%20Umesh%20Darlami",
        "_blank"
      );
    }, 800);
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
            className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-[0_12px_32px_rgba(0,0,0,0.12)] relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-1">
                  Curriculum vitae
                </p>
                <h3 className="text-lg font-medium text-foreground tracking-tight">
                  Umesh Darlami Magar
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Full-Stack Developer & Software Engineer
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg w-8 h-8 flex items-center justify-center border border-border bg-background hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Experience</span>
                </div>
                <p className="text-xs text-muted-foreground">2+ years web dev</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <Globe className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Education</span>
                </div>
                <p className="text-xs text-muted-foreground">BCSIT student</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <MapPin className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Location</span>
                </div>
                <p className="text-xs text-muted-foreground">Kathmandu, Nepal</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-0.5">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                  <span>Availability</span>
                </div>
                <p className="text-xs text-muted-foreground">Open to roles</p>
              </div>
            </div>

            <div className="mb-5">
              <h4 className="text-xs font-medium text-muted-foreground mb-2">
                Core competencies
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
                    className="px-2.5 py-1 rounded-md text-xs bg-secondary text-foreground inline-flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 text-[#16a34a]" strokeWidth={1.75} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  onClick={handleDownload}
                  className="flex-1 h-10 rounded-lg gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>Request latest CV</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="h-10 rounded-lg gap-2 border-border bg-background hover:bg-secondary text-xs font-medium"
                >
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                  <span>{copied ? "Copied" : "Copy email"}</span>
                </Button>
              </div>

              <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-secondary/60 border border-border text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Prefer direct chat</span>
                </div>
                <a
                  href="https://wa.me/9779863755744?text=Hi%20Umesh!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20request%20your%20CV."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline inline-flex items-center gap-1"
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

// Bottom CTA
const CallToAction = () => {
  return (
    <section className="py-16 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-background p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-mono text-muted-foreground">
              Available for collaboration
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
              Have a web app, API, or chatbot project in mind
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Send over your scope or timeline. I work on full-stack React and FastAPI builds as well as custom WhatsApp and LLM integrations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              size="lg"
              className="h-11 px-5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
              asChild
            >
              <Link to="/contact">
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5 rounded-lg border-border bg-card hover:bg-secondary text-foreground text-sm font-medium"
              asChild
            >
              <Link to="/projects">View projects</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);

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
        title="Umesh Darlami - Full-Stack Developer & Software Engineer | BCSIT Student"
        description="Official portfolio of Umesh Darlami, a full-stack developer, software engineer, and BCSIT student in Kathmandu, Nepal. Specializing in React, FastAPI, LLM integrations, and custom AI chatbots."
        keywords="Umesh Darlami, Umesh Darlami Magar, Full-Stack Developer, Software Engineer, Nepal Developer, BCSIT, React Developer, FastAPI, AI Integration, WhatsApp Chatbot Developer, Portfolio"
        schema={homeSchema}
      />
      <Navbar />

      <main>
        {/* Hero */}
        <section className="pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Left column: copy + actions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
                  <span>Available for freelance & full-time roles · Kathmandu</span>
                </div>

                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.025em] leading-[1.06] text-foreground">
                    Full-stack web apps, FastAPI backends, and AI chatbots.
                  </h1>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                    I&apos;m Umesh Darlami, a BCSIT student and software developer building React interfaces, PostgreSQL APIs, and automated WhatsApp & LLM workflows.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    size="lg"
                    className="h-11 px-5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
                    asChild
                  >
                    <Link to="/projects">
                      <span>Explore work</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 px-5 rounded-lg border-border bg-card hover:bg-secondary text-foreground text-sm font-medium gap-2"
                    onClick={() => setShowResumeModal(true)}
                  >
                    <Download className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Resume / CV</span>
                  </Button>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  {[
                    { icon: Github, href: "https://github.com/UDM11", label: "GitHub" },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
                      label: "LinkedIn",
                    },
                    { icon: Mail, href: "mailto:darlamiumesh123@gmail.com", label: "Email" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-lg border border-border bg-card hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150"
                    >
                      <social.icon className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right column: Portrait + Interactive Console */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <img
                    src="/profile.png"
                    alt="Umesh Darlami"
                    className="w-14 h-14 rounded-lg object-cover border border-border shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      Umesh Darlami Magar
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      Full-Stack & AI Integration Developer
                    </p>
                    <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                      github.com/UDM11
                    </p>
                  </div>
                </div>

                <DeveloperConsole />
              </div>
            </motion.div>
          </div>
        </section>

        <StatsSection />
        <TechShowcase />
        <CallToAction />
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
