import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Search,
  ArrowRight,
  X,
  CheckCircle2,
  Layers,
  Brain,
  Info,
  Terminal,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useProjects } from "@/hooks/useProjects";
import { Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const EASE = [0.22, 1, 0.36, 1] as const;
const categories = ["All", "Web", "App", "UI/UX", "AI"];

const getEnrichedProjectDetails = (
  title: string,
  category: string,
  tech: string[]
) => {
  const titleLower = title.toLowerCase();
  const techLower = tech.map((t) => t.toLowerCase());

  if (
    titleLower.includes("chatbot") ||
    titleLower.includes("whatsapp") ||
    titleLower.includes("automation")
  ) {
    return {
      architecture:
        "Runs on an asynchronous FastAPI Python service that ingests webhooks from Twilio and Meta Business API. Conversational state is cached in Redis for low-latency multi-turn replies and persisted to Supabase PostgreSQL, with media assets stored in Supabase Storage.",
      aiCapabilities:
        "Uses OpenAI GPT-4o for intent classification and structured tool calling. Orchestrates multi-step LangChain agents and semantic search over product catalogs stored as pgvector embeddings.",
      features: [
        "Real-time Twilio & Meta WhatsApp webhook ingestion",
        "OpenAI GPT-4o intent routing and tool calling",
        "Redis session cache for multi-turn context",
        "Supabase PostgreSQL persistence and media logs",
        "Semantic search (RAG) with pgvector embeddings",
      ],
      flowDiagram: `[WhatsApp Client] --------> [Meta Business API]
                                   |
                                   v
+-------------------------------------------------------+
|                FastAPI Backend (Fly.io)               |
|  +-------------------+        +--------------------+  |
|  | Webhook Router    | -----> | LLM Agent Router   |  |
|  +-------------------+        +--------------------+  |
|           |                            |              |
|           v                            v              |
|     [Redis Cache]              [OpenAI GPT-4o]        |
+-------------------------------------------------------+
      |                                  |
      v                                  v
[Supabase PostgreSQL] <----------> [pgvector Embeddings]`,
    };
  }

  if (
    titleLower.includes("portfolio") ||
    titleLower.includes("website") ||
    titleLower.includes("darlami")
  ) {
    return {
      architecture:
        "Packaged as a single-container application deployed on Fly.io. FastAPI serves the compiled React SPA statically alongside dynamic API routes (/api/projects, /api/contact, /api/admin) backed by Supabase.",
      aiCapabilities:
        "Includes an embedded assistant endpoint grounded on Umesh's projects, skills, and experience so visitors and recruiters can query portfolio details directly.",
      features: [
        "Single-container FastAPI + React SPA deployment",
        "Admin CMS connected to Supabase PostgreSQL",
        "Custom domain, SSL, and proxy via Cloudflare",
        "Structured JSON-LD schema, robots.txt, and sitemap",
        "Interactive portfolio Q&A assistant",
      ],
      flowDiagram: `[User HTTPS Request] --------> [Cloudflare Edge (SSL & Proxy)]
                                            |
                                            v
                                   [Fly.io VM Container]
                                            |
                         +------------------+------------------+
                         |                                     |
                         v                                     v
             [FastAPI ASGI Application]               [Vite React SPA]
             - /api/projects (CRUD)                   - /projects
             - /api/contact                           - /about
                         |
                         v
                [Supabase Client SDK]`,
    };
  }

  if (
    category === "Web" ||
    techLower.includes("react") ||
    techLower.includes("next.js")
  ) {
    return {
      architecture:
        "Built with React and TypeScript on the client and a FastAPI REST layer on the backend. Uses TanStack Query for client caching and Supabase for relational persistence and CDN media storage.",
      aiCapabilities:
        "Supports optional AI extensions including automated text summaries, semantic filtering, and structured prompt workflows.",
      features: [
        "TypeScript type safety across client and API models",
        "Responsive Tailwind CSS layout",
        "TanStack Query caching for fast navigation",
        "Supabase PostgreSQL and Storage integration",
      ],
      flowDiagram: `[Web Browser Client] --------> [Cloudflare CDN]
                                        |
                                        v
                              [FastAPI API Backend]
                                        |
                    +-------------------+-------------------+
                    |                                       |
                    v                                       v
           [Supabase PostgreSQL]                    [Supabase Storage]`,
    };
  }

  if (
    category === "AI" ||
    techLower.includes("openai") ||
    techLower.includes("llm") ||
    techLower.includes("langchain")
  ) {
    return {
      architecture:
        "Runs on a Python FastAPI microservice for concurrent request handling, dynamic prompt construction, session memory management, and hosted LLM API orchestration.",
      aiCapabilities:
        "Integrates OpenAI and Anthropic SDKs with structured system prompts, Retrieval-Augmented Generation (RAG) context injection, and token-streamed responses.",
      features: [
        "Structured prompt templates and guardrails",
        "Session-level conversation memory",
        "RAG vector search integration",
        "Rate limiting, fallbacks, and request logging",
      ],
      flowDiagram: `[User Prompt] --------> [FastAPI Endpoint]
                               |
                               v
                      [LangChain Executor]
                               |
            +------------------+------------------+
            |                                     |
            v                                     v
  [OpenAI Chat API]                       [pgvector Index]`,
    };
  }

  return {
    architecture:
      "React and TypeScript frontend paired with a FastAPI backend, PostgreSQL persistence, and Supabase object storage.",
    aiCapabilities:
      "Supports optional semantic filtering, automated summaries, and natural-language workflow triggers.",
    features: [
      "RESTful API endpoints with Pydantic validation",
      "Database schema migrations and RLS policies",
      "JWT-based admin authentication",
      "Separated dev, staging, and production config",
    ],
    flowDiagram: `[Client Request] --------> [FastAPI Backend]
                                   |
                +------------------+------------------+
                |                                     |
                v                                     v
      [Supabase Database]                     [Supabase Storage]`,
  };
};

const ProjectCard = ({
  project,
  onShowModal,
  onShowCodeModal,
  onCardClick,
  onTechClick,
}: {
  project: any;
  onShowModal: () => void;
  onShowCodeModal: () => void;
  onCardClick: () => void;
  onTechClick: (techName: string) => void;
}) => {
  return (
    <div
      onClick={onCardClick}
      className="group cursor-pointer rounded-xl border border-border bg-card overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-foreground/20 transition-colors duration-150"
    >
      <div className="relative overflow-hidden aspect-video bg-secondary border-b border-border">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />

        {project.status && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-card/95 border border-border text-[11px] font-mono text-foreground">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.status === "Completed"
                  ? "bg-[#16a34a]"
                  : project.status === "In Progress"
                  ? "bg-amber-500"
                  : "bg-muted-foreground"
              }`}
            />
            {project.status}
          </span>
        )}

        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-card/95 border border-border text-[11px] font-mono text-muted-foreground">
          {project.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-base font-medium text-foreground tracking-tight group-hover:text-primary transition-colors duration-150">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {project.features && project.features.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {project.features.slice(0, 2).map((feature: string, idx: number) => (
                <span
                  key={idx}
                  className="text-[11px] px-2 py-0.5 rounded-md border border-border bg-background text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
              {project.features.length > 2 && (
                <span className="text-[11px] px-2 py-0.5 rounded-md bg-secondary text-muted-foreground font-mono">
                  +{project.features.length - 2}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="space-y-3 pt-3 border-t border-border">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech: string) => (
              <button
                key={tech}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTechClick(tech);
                }}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground transition-colors duration-150"
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 h-9 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5"
              onClick={(e) => {
                e.stopPropagation();
                if (project.demo && project.demo.trim() !== "") {
                  window.open(project.demo, "_blank");
                } else {
                  onShowModal();
                }
              }}
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Live demo</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 h-9 rounded-lg border-border bg-background hover:bg-secondary text-foreground text-xs font-medium gap-1.5"
              onClick={(e) => {
                e.stopPropagation();
                if (project.github && project.github.trim() !== "") {
                  window.open(project.github, "_blank");
                } else {
                  onShowCodeModal();
                }
              }}
            >
              <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Repository</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { data: projects = [], isLoading } = useProjects();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState(searchParams.get("tech") || "");
  const [copiedDiagram, setCopiedDiagram] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [selectedShowcaseProject, setSelectedShowcaseProject] = useState<
    any | null
  >(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "architecture" | "ai"
  >("overview");

  useEffect(() => {
    document.body.style.overflow =
      showModal || showCodeModal || selectedShowcaseProject ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showModal, showCodeModal, selectedShowcaseProject]);

  const handleTechClick = (techName: string) => {
    setSearchTerm(techName);
    toast({
      title: "Filter applied",
      description: `Showing projects using ${techName}.`,
    });
    const searchElement = document.getElementById("search-anchor");
    if (searchElement) {
      searchElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleCopyDiagram = (diagramText: string) => {
    navigator.clipboard.writeText(diagramText);
    setCopiedDiagram(true);
    toast({
      title: "Diagram copied",
      description: "Architecture diagram copied to clipboard.",
    });
    setTimeout(() => setCopiedDiagram(false), 2000);
  };

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some((tech) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Featured Software Projects | Umesh Darlami",
    description:
      "Portfolio showcase of full-stack web applications, REST APIs, and AI chatbots built by Umesh Darlami.",
    url: "https://umeshdarlami.com.np/projects",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Projects | Umesh Darlami - Full-Stack & AI Systems"
        description="Explore full-stack web applications, FastAPI backends, and custom AI chatbots engineered by Umesh Darlami."
        schema={projectsSchema}
      />
      <Navbar />

      <main>
        {/* Header & Filters */}
        <section className="pt-28 pb-10 border-b border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs />

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
            >
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-mono text-muted-foreground tabular-nums">
                  {filteredProjects.length} project
                  {filteredProjects.length !== 1 ? "s" : ""}
                </p>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Selected projects
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Full-stack web applications, FastAPI services, database schemas, and automated AI integrations.
                </p>
              </div>

              <div
                id="search-anchor"
                className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
              >
                <div className="relative w-full sm:w-64">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <Input
                    placeholder="Search projects"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-8 h-10 bg-background border-border rounded-lg text-sm"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  )}
                </div>

                <div className="inline-flex p-1 bg-background border border-border rounded-lg">
                  {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="border border-border bg-card rounded-xl overflow-hidden"
                  >
                    <div className="aspect-video bg-secondary" />
                    <div className="p-5 space-y-3">
                      <div className="h-5 w-2/3 bg-secondary rounded" />
                      <div className="h-3.5 w-full bg-secondary rounded" />
                      <div className="h-3.5 w-4/5 bg-secondary rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    onShowModal={() => setShowModal(true)}
                    onShowCodeModal={() => setShowCodeModal(true)}
                    onTechClick={handleTechClick}
                    onCardClick={() => {
                      setSelectedShowcaseProject(project);
                      setActiveTab("overview");
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 max-w-md mx-auto space-y-4">
                <div className="w-12 h-12 mx-auto rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground">
                  <Search className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-medium text-foreground">
                  No matching projects
                </h3>
                <p className="text-sm text-muted-foreground">
                  Try another keyword or clear the active category filter.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                  }}
                  variant="outline"
                  size="sm"
                  className="rounded-lg border-border"
                >
                  Reset filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-background p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-mono text-muted-foreground">
                  Collaborate
                </p>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                  Need a custom web app or AI workflow
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Share your project requirements and we can plan the architecture, API routes, and delivery timeline.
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
                  <Link to="/about">About Umesh</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedShowcaseProject &&
          (() => {
            const enrichment = getEnrichedProjectDetails(
              selectedShowcaseProject.title,
              selectedShowcaseProject.category,
              selectedShowcaseProject.tech
            );
            return (
              <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px]"
                  onClick={() => setSelectedShowcaseProject(null)}
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="bg-card border border-border rounded-2xl max-w-2xl w-full shadow-[0_12px_32px_rgba(0,0,0,0.14)] overflow-hidden flex flex-col max-h-[85vh] z-10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative h-48 w-full overflow-hidden shrink-0 border-b border-border bg-secondary">
                    <img
                      src={selectedShowcaseProject.image}
                      alt={selectedShowcaseProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <button
                      type="button"
                      onClick={() => setSelectedShowcaseProject(null)}
                      aria-label="Close modal"
                      className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-colors duration-150"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>

                    <div className="absolute bottom-4 left-6 right-6 text-left">
                      <div className="flex gap-2 mb-1.5 font-mono text-[11px] text-white/80">
                        <span>{selectedShowcaseProject.category}</span>
                        <span>·</span>
                        <span>{selectedShowcaseProject.status}</span>
                      </div>
                      <h3 className="text-xl font-medium text-white tracking-tight">
                        {selectedShowcaseProject.title}
                      </h3>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-border bg-secondary/40 px-6 py-2 gap-1.5 shrink-0">
                    {[
                      { id: "overview", label: "Overview", icon: Info },
                      { id: "architecture", label: "Architecture", icon: Layers },
                      { id: "ai", label: "AI & automation", icon: Brain },
                    ].map((tab) => {
                      const TabIcon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 ${
                            isActive
                              ? "bg-card text-foreground border border-border shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <TabIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Body */}
                  <div className="p-6 overflow-y-auto flex-1 space-y-5 text-left">
                    {activeTab === "overview" && (
                      <div className="space-y-5">
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground mb-1.5">
                            Description
                          </h4>
                          <p className="text-sm text-foreground leading-relaxed">
                            {selectedShowcaseProject.description}
                          </p>
                        </div>

                        {enrichment.features && enrichment.features.length > 0 && (
                          <div>
                            <h4 className="text-xs font-medium text-muted-foreground mb-2">
                              Key features
                            </h4>
                            <ul className="grid sm:grid-cols-2 gap-2">
                              {enrichment.features.map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-muted-foreground"
                                >
                                  <CheckCircle2
                                    className="h-4 w-4 text-[#16a34a] shrink-0 mt-0.5"
                                    strokeWidth={1.5}
                                  />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground mb-2">
                            Stack
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedShowcaseProject.tech.map(
                              (techItem: string) => (
                                <span
                                  key={techItem}
                                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-secondary text-foreground"
                                >
                                  {techItem}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "architecture" && (
                      <div className="space-y-5">
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground mb-1.5">
                            System architecture
                          </h4>
                          <p className="text-sm text-foreground leading-relaxed">
                            {enrichment.architecture}
                          </p>
                        </div>

                        {enrichment.flowDiagram && (
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="text-xs font-medium text-muted-foreground">
                                Data flow
                              </h4>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyDiagram(enrichment.flowDiagram)
                                }
                                className="text-xs font-medium text-foreground inline-flex items-center gap-1.5 bg-secondary hover:bg-secondary/80 border border-border px-2.5 py-1 rounded-md transition-colors duration-150"
                              >
                                {copiedDiagram ? (
                                  <Check className="h-3.5 w-3.5 text-[#16a34a]" strokeWidth={1.5} />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                                )}
                                <span>{copiedDiagram ? "Copied" : "Copy"}</span>
                              </button>
                            </div>

                            <div className="p-4 bg-[#0b0d14] border border-[#1e2433] rounded-xl font-mono text-xs text-[#eef0f5] overflow-hidden">
                              <div className="flex items-center gap-1.5 text-[#a3a9b8] border-b border-white/[0.08] pb-2 mb-3">
                                <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
                                <span>System map</span>
                              </div>
                              <pre className="overflow-x-auto whitespace-pre leading-5 text-[#7dd3fc]">
                                {enrichment.flowDiagram}
                              </pre>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === "ai" && (
                      <div className="space-y-4">
                        <div className="p-4 bg-secondary/60 border border-border rounded-xl flex items-start gap-3">
                          <Brain
                            className="h-5 w-5 text-primary shrink-0 mt-0.5"
                            strokeWidth={1.5}
                          />
                          <div>
                            <h4 className="font-medium text-foreground text-sm">
                              AI integration notes
                            </h4>
                            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                              Configured with structured prompts, validation checks, and grounded retrieval where applicable.
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground mb-1.5">
                            Capabilities
                          </h4>
                          <p className="text-sm text-foreground leading-relaxed">
                            {enrichment.aiCapabilities}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Modal Footer */}
                  <div className="border-t border-border p-4 flex flex-col sm:flex-row gap-2.5 justify-end bg-secondary/30 shrink-0">
                    <Button
                      variant="outline"
                      className="h-10 rounded-lg border-border bg-card hover:bg-secondary text-xs font-medium gap-1.5"
                      onClick={() => {
                        if (
                          selectedShowcaseProject.github &&
                          selectedShowcaseProject.github.trim() !== ""
                        ) {
                          window.open(selectedShowcaseProject.github, "_blank");
                        } else {
                          setShowCodeModal(true);
                        }
                      }}
                    >
                      <Github className="h-4 w-4" strokeWidth={1.5} />
                      <span>View repository</span>
                    </Button>
                    <Button
                      className="h-10 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5"
                      onClick={() => {
                        if (
                          selectedShowcaseProject.demo &&
                          selectedShowcaseProject.demo.trim() !== ""
                        ) {
                          window.open(selectedShowcaseProject.demo, "_blank");
                        } else {
                          setShowModal(true);
                        }
                      }}
                    >
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      <span>Open live demo</span>
                    </Button>
                  </div>
                </motion.div>
              </div>
            );
          })()}
      </AnimatePresence>

      {/* Under Development Notice */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px]"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="bg-card border border-border rounded-2xl p-6 max-w-sm w-full shadow-[0_12px_32px_rgba(0,0,0,0.12)] relative z-10 text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-10 h-10 mx-auto rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                <ExternalLink className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-medium text-foreground">
                  Demo in staging
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  This project is currently being tested before its public URL is published.
                </p>
              </div>
              <Button
                onClick={() => setShowModal(false)}
                className="w-full h-10 rounded-lg text-xs font-medium"
              >
                Close
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confidential Repo Notice */}
      <AnimatePresence>
        {showCodeModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px]"
              onClick={() => setShowCodeModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="bg-card border border-border rounded-2xl p-6 max-w-sm w-full shadow-[0_12px_32px_rgba(0,0,0,0.12)] relative z-10 text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-10 h-10 mx-auto rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                <Github className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-medium text-foreground">
                  Private client repository
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The source code for this client project is private and not publicly hosted on GitHub.
                </p>
              </div>
              <Button
                onClick={() => setShowCodeModal(false)}
                className="w-full h-10 rounded-lg text-xs font-medium"
              >
                Close
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Projects;
