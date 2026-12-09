import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useSkills } from "@/hooks/usePortfolioData";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  Code2,
  Database,
  Palette,
  Brain,
  ArrowRight,
  Search,
  MessageSquare,
  Users,
  Globe,
  Layers,
  Server,
  GitBranch,
  Monitor,
  Figma,
  Settings,
  Cloud,
  Lightbulb,
  Clock,
  CheckCircle,
  Zap,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const skillProficiency = [
  { name: "Frontend development", level: 95, icon: Code2 },
  { name: "Backend development", level: 88, icon: Database },
  { name: "AI development & RAG", level: 85, icon: Brain },
  { name: "Chatbot automation", level: 90, icon: MessageSquare },
  { name: "DevOps & cloud", level: 78, icon: Cloud },
  { name: "UI/UX design", level: 82, icon: Palette },
  { name: "Systems & debugging", level: 92, icon: Lightbulb },
];

const skillStats = [
  { number: "15+", label: "Core technologies" },
  { number: "2+ yrs", label: "Hands-on experience" },
  { number: "10+", label: "Shipped projects" },
  { number: "4", label: "Stack layers" },
];

const getCategoryIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("frontend")) return Code2;
  if (t.includes("backend") || t.includes("database")) return Database;
  if (t.includes("ai") || t.includes("bot")) return Brain;
  if (t.includes("tool") || t.includes("devops")) return Settings;
  return Layers;
};

const getSkillIcon = (skillName: string) => {
  const name = skillName.toLowerCase();
  if (name.includes("html")) return Globe;
  if (name.includes("css") || name.includes("tailwind")) return Palette;
  if (name.includes("javascript") || name.includes("typescript")) return Code2;
  if (name.includes("react") || name.includes("next.js")) return Layers;
  if (name.includes("framer") || name.includes("fastapi")) return Zap;
  if (name.includes("node.js") || name.includes("express")) return Server;
  if (name.includes("mongodb") || name.includes("postgresql")) return Database;
  if (name.includes("api") || name.includes("graphql") || name.includes("jwt"))
    return Server;
  if (
    name.includes("langchain") ||
    name.includes("langgraph") ||
    name.includes("rag") ||
    name.includes("ai") ||
    name.includes("llm") ||
    name.includes("openai") ||
    name.includes("hugging")
  )
    return Brain;
  if (
    name.includes("chatbot") ||
    name.includes("whatsapp") ||
    name.includes("dialogflow") ||
    name.includes("twilio") ||
    name.includes("chatgpt")
  )
    return MessageSquare;
  if (name.includes("git") || name.includes("github")) return GitBranch;
  if (name.includes("vs code") || name.includes("postman")) return Monitor;
  if (name.includes("figma")) return Figma;
  if (name.includes("linux") || name.includes("docker")) return Settings;
  if (
    name.includes("vercel") ||
    name.includes("netlify") ||
    name.includes("render")
  )
    return Cloud;
  if (name.includes("problem") || name.includes("critical")) return Lightbulb;
  if (name.includes("team") || name.includes("communication")) return Users;
  if (name.includes("time")) return Clock;
  if (name.includes("adaptability")) return TrendingUp;
  return CheckCircle;
};

const SkillCategoryCard = ({ category }: { category: any }) => {
  const [filter, setFilter] = useState("");
  const categoryTitle = category.category || category.title || "Skills";
  const items: string[] = category.skills || category.items || [];

  const filteredSkills = items.filter((skill) =>
    skill.toLowerCase().includes(filter.toLowerCase())
  );

  const Icon = getCategoryIcon(categoryTitle);

  return (
    <div className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
              <Icon className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-medium text-foreground">
              {categoryTitle}
            </h3>
          </div>
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {filteredSkills.length}
          </span>
        </div>

        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground"
            strokeWidth={1.5}
          />
          <input
            type="text"
            placeholder="Filter tools"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-xs bg-background border border-border focus:border-primary focus:outline-none rounded-lg text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {filteredSkills.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {filteredSkills.map((skill) => {
              const SkillIcon = getSkillIcon(skill);
              return (
                <Link
                  key={skill}
                  to={`/projects?tech=${encodeURIComponent(skill)}`}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-background border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary text-foreground transition-colors duration-150 inline-flex items-center gap-1.5"
                >
                  <SkillIcon className="h-3.5 w-3.5 opacity-75" strokeWidth={1.5} />
                  <span>{skill}</span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground py-4 text-center">
            No matching tools
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>Click any tag to filter projects</span>
        <span className="font-mono">{categoryTitle}</span>
      </div>
    </div>
  );
};

const Skills = () => {
  const { data: skillCategories = [], isLoading } = useSkills();

  const skillsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://umeshdarlami.com.np/skills#webpage",
        url: "https://umeshdarlami.com.np/skills",
        name: "Technical Skills Matrix | Umesh Darlami",
        description:
          "Technical competencies of Umesh Darlami, spanning frontend (React, TS), backend (FastAPI, Node), database management (Supabase, PostgreSQL), and AI integrations.",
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
            name: "Skills",
            item: "https://umeshdarlami.com.np/skills",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Technical Skills Matrix | Umesh Darlami"
        description="Technical competencies of Umesh Darlami, spanning frontend (React, TS), backend (FastAPI, Node), database management (Supabase, PostgreSQL), and AI integrations."
        keywords="Umesh Darlami skills, developer stack, React TypeScript developer, Python developer, database skills"
        schema={skillsSchema}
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
                  Capabilities
                </p>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Skills & technologies
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Languages, frameworks, databases, and AI tooling used across frontend, backend, and automation work.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Button
                  size="lg"
                  className="h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
                  asChild
                >
                  <Link to="/projects">
                    <span>See skills in projects</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-10 px-4 rounded-lg border-border bg-background hover:bg-secondary text-foreground text-sm font-medium"
                  asChild
                >
                  <Link to="/contact">Contact</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-10 border-b border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {skillStats.map((stat) => (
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
          </div>
        </section>

        {/* Core Proficiency */}
        <section className="py-14 border-b border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-mono text-muted-foreground">
                  Proficiency
                </p>
                <h2 className="text-2xl font-medium tracking-tight text-foreground">
                  Core areas
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Relative depth across primary engineering disciplines.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillProficiency.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="p-4 rounded-xl border border-border bg-card space-y-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 font-medium text-foreground">
                          <Icon
                            className="h-4 w-4 text-muted-foreground"
                            strokeWidth={1.5}
                          />
                          <span>{skill.name}</span>
                        </div>
                        <span className="font-mono text-muted-foreground tabular-nums">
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
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <p className="text-xs font-mono text-muted-foreground mb-1">
                Directory
              </p>
              <h2 className="text-2xl font-medium tracking-tight text-foreground">
                Tools by category
              </h2>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl border border-border bg-card space-y-4"
                  >
                    <div className="h-5 w-1/3 bg-secondary rounded" />
                    <div className="h-9 w-full bg-secondary rounded" />
                    <div className="flex gap-2">
                      <div className="h-6 w-16 bg-secondary rounded" />
                      <div className="h-6 w-20 bg-secondary rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories.map((category: any, index: number) => (
                  <SkillCategoryCard
                    key={category.category || category.title || index}
                    category={category}
                  />
                ))}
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

export default Skills;
