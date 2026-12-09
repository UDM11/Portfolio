import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useExperience } from "@/hooks/usePortfolioData";
import { Link } from "react-router-dom";
import { useState } from "react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const EASE = [0.22, 1, 0.36, 1] as const;

const summaryStats = [
  { number: "10+", label: "Projects completed" },
  { number: "5+", label: "Client deliveries" },
  { number: "2+ yrs", label: "Engineering experience" },
  { number: "2024", label: "BCSIT start year" },
];

const skillCategories = [
  {
    title: "Frontend architecture",
    skills: [
      { name: "React & Next.js", level: 90 },
      { name: "Tailwind CSS & Motion", level: 90 },
      { name: "UI prototyping", level: 75 },
    ],
  },
  {
    title: "Backend & systems",
    skills: [
      { name: "Python & FastAPI", level: 85 },
      { name: "Node.js & Express", level: 85 },
      { name: "PostgreSQL & Supabase", level: 80 },
    ],
  },
  {
    title: "AI & automation",
    skills: [
      { name: "LLM APIs & RAG", level: 85 },
      { name: "WhatsApp & web chatbots", level: 90 },
      { name: "API & webhook pipelines", level: 85 },
    ],
  },
];

const Experience = () => {
  const { data: timeline = [], isLoading } = useExperience();
  const [filter, setFilter] = useState<"all" | "experience" | "education">(
    "all"
  );

  const filteredTimeline = timeline.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  const experienceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://umeshdarlami.com.np/experience#webpage",
        url: "https://umeshdarlami.com.np/experience",
        name: "Work Experience & Education | Umesh Darlami",
        description:
          "Professional software engineering experience and academic history of Umesh Darlami, detailing roles, organizations, and key achievements.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://umeshdarlami.com.np/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Experience",
            item: "https://umeshdarlami.com.np/experience",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Work Experience & Education | Umesh Darlami"
        description="Professional software engineering experience and academic history of Umesh Darlami, detailing roles, organizations, and key achievements."
        keywords="Umesh Darlami experience, Umesh Darlami resume, career history, developer experience, education timeline"
        schema={experienceSchema}
      />
      <Navbar />

      <main>
        {/* Header */}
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
                <p className="text-xs font-mono text-muted-foreground">
                  Background
                </p>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Experience & education
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Academic coursework, freelance software delivery, and backend engineering milestones.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Button
                  size="lg"
                  className="h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
                  asChild
                >
                  <Link to="/contact">
                    <span>Work with me</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-10 px-4 rounded-lg border-border bg-background hover:bg-secondary text-foreground text-sm font-medium"
                  asChild
                >
                  <Link to="/projects">View projects</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Summary & Proficiency */}
        <section className="py-12 border-b border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {summaryStats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="text-2xl font-medium text-foreground tabular-nums mb-1">
                    {stat.number}
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-medium tracking-tight text-foreground mb-5">
                Technical proficiency
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skillCategories.map((category) => (
                  <div
                    key={category.title}
                    className="p-5 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-5"
                  >
                    <h3 className="text-sm font-medium text-foreground pb-3 border-b border-border">
                      {category.title}
                    </h3>
                    <div className="space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-foreground font-medium">
                              {skill.name}
                            </span>
                            <span className="text-muted-foreground font-mono tabular-nums">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chronological Timeline */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-1">
                  Chronology
                </p>
                <h2 className="text-2xl font-medium tracking-tight text-foreground">
                  Timeline
                </h2>
              </div>

              <div className="inline-flex p-1 bg-card border border-border rounded-lg self-start sm:self-auto">
                {(["all", "experience", "education"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors duration-150 ${
                      filter === opt
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl border border-border bg-card space-y-3"
                  >
                    <div className="h-4 w-24 bg-secondary rounded" />
                    <div className="h-5 w-1/2 bg-secondary rounded" />
                    <div className="h-3.5 w-full bg-secondary rounded" />
                  </div>
                ))}
              </div>
            ) : filteredTimeline.length === 0 ? (
              <div className="p-8 rounded-xl border border-border bg-card text-center text-sm text-muted-foreground">
                No entries found for this filter.
              </div>
            ) : (
              <div className="space-y-4 border-l border-border pl-6 ml-2">
                {filteredTimeline.map((item: any, index: number) => {
                  const Icon =
                    item.type === "education" ? GraduationCap : Briefcase;
                  return (
                    <div key={index} className="relative">
                      <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-card border border-border flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </span>

                      <div className="p-5 sm:p-6 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span className="capitalize">
                              {item.type === "education"
                                ? "Education"
                                : "Experience"}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground tabular-nums">
                            <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {item.period}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-medium text-foreground">
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                          <Building2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{item.organization}</span>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Experience;
