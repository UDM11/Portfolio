import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Layers,
  Github,
  ExternalLink,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEO } from "@/components/SEO";
import { useProjects } from "@/hooks/useProjects";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

const EASE = [0.23, 1, 0.32, 1] as const;

interface DisplayProject {
  id: string | number;
  title: string;
  description: string;
  category: string;
  status: string;
  tech: string[];
  image: string;
  featured?: boolean;
  github?: string;
  demo?: string;
  stars?: number;
  forks?: number;
}

const fallbackProjects: DisplayProject[] = [
  {
    id: 1,
    title: "E-Commerce Marketplace",
    description:
      "Full-stack marketplace platform with Stripe payment integration, real-time inventory management, vendor dashboard, and order tracking system.",
    category: "E-Commerce",
    status: "Live",
    tech: ["React", "FastAPI", "PostgreSQL", "Stripe", "Tailwind"],
    image: "/placeholder.svg",
    featured: true,
    stars: 124,
    forks: 28,
  },
  {
    id: 2,
    title: "AI Customer Support Bot",
    description:
      "WhatsApp-integrated LLM chatbot with RAG architecture, multi-language support, automated ticket escalation, and conversation analytics dashboard.",
    category: "AI & Automation",
    status: "Production",
    tech: ["LangChain", "OpenAI", "Twilio", "Supabase", "Python"],
    image: "/placeholder.svg",
    featured: true,
    stars: 89,
    forks: 15,
  },
  {
    id: 3,
    title: "SaaS Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive data visualizations, user role management, CSV/PDF export, and team collaboration features.",
    category: "SaaS",
    status: "Beta",
    tech: ["Next.js", "Python", "Recharts", "PostgreSQL", "Docker"],
    image: "/placeholder.svg",
    featured: true,
    stars: 156,
    forks: 42,
  },
  {
    id: 4,
    title: "Task Management API",
    description:
      "RESTful API for task and project management with JWT authentication, role-based access control, file attachments, and email notifications.",
    category: "Backend API",
    status: "Active",
    tech: ["FastAPI", "PostgreSQL", "JWT", "Docker", "Redis"],
    image: "/placeholder.svg",
    featured: false,
    stars: 67,
    forks: 12,
  },
  {
    id: 5,
    title: "Personal Finance Tracker",
    description:
      "Personal finance application with expense categorization, budget planning, financial reports, and bank statement parsing.",
    category: "Finance",
    status: "MVP",
    tech: ["React", "Node.js", "MongoDB", "Chart.js", "AWS"],
    image: "/placeholder.svg",
    featured: false,
    stars: 43,
    forks: 8,
  },
  {
    id: 6,
    title: "Real-Time Chat App",
    description:
      "WebSocket-based real-time chat application with rooms, direct messaging, file sharing, presence indicators, and message encryption.",
    category: "Communication",
    status: "Prototype",
    tech: ["React", "Socket.io", "Node.js", "Redis", "Tailwind"],
    image: "/placeholder.svg",
    featured: false,
    stars: 78,
    forks: 19,
  },
];

const Projects = () => {
  const { data: dbProjects, isLoading } = useProjects();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const projects: DisplayProject[] = useMemo(() => {
    if (dbProjects && dbProjects.length > 0) {
      return dbProjects.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        category: p.category || "Web",
        status: p.status || "Completed",
        tech: p.tech || [],
        image: p.image || "/placeholder.svg",
        github: p.github || undefined,
        demo: p.demo || undefined,
        featured: false,
      }));
    }
    return fallbackProjects;
  }, [dbProjects]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.status)))],
    [projects],
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = categoryFilter === "All" || p.category === categoryFilter;
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [projects, search, categoryFilter, statusFilter]);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `https://umeshdarlami.com.np/projects`,
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Projects - Umesh Darlami"
        description="Explore my portfolio of projects including web applications, APIs, and AI integrations."
        schema={projectSchema}
      />
      <Navbar />

      <main>
        <section className="py-20 sm:py-28">
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="space-y-12"
            >
              <div className="text-center lg:text-left">
                <SectionHeading
                  eyebrow="Portfolio"
                  title="My Projects"
                  description="A collection of projects I've built, ranging from web applications and APIs to AI-powered automation tools."
                  align="center"
                  className="mb-8"
                />
              </div>

              {/* Filters & Search */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <Input
                      placeholder="Search projects..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="appearance-none w-32 pl-10 pr-8 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="relative">
                      <Layers className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="appearance-none w-32 pl-10 pr-8 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => { setSearch(""); setCategoryFilter("All"); setStatusFilter("All"); }}>
                      Reset
                    </Button>
                  </div>
                </div>
                <div className="mt-4 text-xs font-mono text-muted-foreground">
                  {filteredProjects.length} of {projects.length} projects
                </div>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-80 rounded-2xl border border-border bg-card animate-pulse" />
                  ))
                ) : filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      whileInView={{ opacity: 1, y: 0 }}
                      initial={{ opacity: 0, y: 20 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="group relative"
                    >
                      <Card className="overflow-hidden hover:border-primary/40 transition-all duration-300">
                        <div className="relative h-48 overflow-hidden bg-secondary">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute top-3 right-3 flex gap-2">
                            <Badge
                              variant={project.status === "Live" ? "default" : "outline"}
                              className="px-2 py-1 text-[10px]"
                            >
                              {project.status}
                            </Badge>
                            {project.featured && (
                              <Badge variant="accent" className="px-2 py-1 text-[10px]">
                                Featured
                              </Badge>
                            )}
                          </div>
                        </div>
                        <CardContent className="p-5">
                          <div className="flex justify-between items-start mb-2">
                            <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                              {project.title}
                            </CardTitle>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tech.map((t) => (
                              <Badge key={t} variant="secondary" className="text-[10px]">
                                {t}
                              </Badge>
                            ))}
                          </div>
                          <CardFooter>
                            <div className="flex items-center justify-between w-full">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                {project.category}
                              </span>
                              <div className="flex items-center gap-1">
                                {project.github && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} on GitHub`}
                                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/50 transition-colors"
                                  >
                                    <Github className="w-4 h-4" strokeWidth={1.5} />
                                  </a>
                                )}
                                {project.demo && (
                                  <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} live demo`}
                                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/50 transition-colors"
                                  >
                                    <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                                  </a>
                                )}
                              </div>
                            </div>
                          </CardFooter>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-3 flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground mb-4">
                      <Search className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">No projects found</h3>
                    <p className="text-sm text-muted-foreground mb-6">Try adjusting your search or filter criteria.</p>
                    <Button variant="outline" onClick={() => { setSearch(""); setCategoryFilter("All"); setStatusFilter("All"); }}>
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
