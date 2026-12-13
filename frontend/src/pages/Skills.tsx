import { motion } from "framer-motion";
import {
  Code,
  Database,
  Layers,
  Globe,
  Award,
  Sparkles,
  CheckCircle2,
  Link as LinkIcon,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SEO } from "@/components/SEO";
import { useSkills } from "@/hooks/usePortfolioData";
import { useMemo } from "react";

const EASE = [0.23, 1, 0.32, 1] as const;

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code className="w-5 h-5" strokeWidth={1.5} />,
    color: "text-primary",
    skills: [
      { name: "React", level: 92, desc: "Component architecture, hooks, state management" },
      { name: "TypeScript", level: 90, desc: "Strict type safety, interfaces, generics" },
      { name: "Next.js", level: 85, desc: "SSR, static generation, routing optimization" },
      { name: "Tailwind CSS", level: 95, desc: "Utility-first layouts and design systems" },
      { name: "Framer Motion", level: 88, desc: "UI transitions and layout animations" },
    ],
  },
  {
    title: "Backend & APIs",
    icon: <Database className="w-5 h-5" strokeWidth={1.5} />,
    color: "text-accent",
    skills: [
      { name: "FastAPI", level: 90, desc: "Async Python APIs and Pydantic validation" },
      { name: "Node.js & Express", level: 85, desc: "JavaScript runtime APIs and middleware" },
      { name: "PostgreSQL", level: 82, desc: "Relational modeling, indexing, SQL queries" },
      { name: "Supabase", level: 88, desc: "Postgres, storage buckets, auth, RLS" },
      { name: "RESTful APIs", level: 95, desc: "Resource design, pagination, error handling" },
    ],
  },
  {
    title: "AI & Automation",
    icon: <Sparkles className="w-5 h-5" strokeWidth={1.5} />,
    color: "text-primary",
    skills: [
      { name: "OpenAI API", level: 90, desc: "Tool calling, embeddings, structured output" },
      { name: "LangChain", level: 85, desc: "Agent chains and stateful decision graphs" },
      { name: "RAG Systems", level: 82, desc: "Vector search and grounded context retrieval" },
      { name: "AI Agents", level: 80, desc: "Multi-step task execution and tool routing" },
      { name: "WhatsApp Automation", level: 92, desc: "WhatsApp, web support, and booking assistants" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: <Layers className="w-5 h-5" strokeWidth={1.5} />,
    color: "text-accent",
    skills: [
      { name: "Docker", level: 78, desc: "Containerized builds and environment parity" },
      { name: "Git & GitHub", level: 90, desc: "Branch workflows and CI/CD actions" },
      { name: "Linux", level: 80, desc: "Shell tooling, services, server configuration" },
      { name: "AWS", level: 72, desc: "Compute instances and S3 object storage" },
      { name: "Vercel & Render", level: 88, desc: "Automated frontend and API deployments" },
    ],
  },
];

const Skills = () => {
  const { data: dbSkills } = useSkills();

  // Prefer CMS-managed skills from the API; fall back to the static
  // proficiency data when the backend is offline or the table is empty.
  const displayCategories = useMemo(() => {
    if (!dbSkills || dbSkills.length === 0) return skillCategories;
    const staticSkillByName = new Map(
      skillCategories.flatMap((cat) => cat.skills.map((s) => [s.name.toLowerCase(), s] as const)),
    );
    const staticCatByTitle = new Map(
      skillCategories.map((cat) => [cat.title.toLowerCase(), cat] as const),
    );
    return dbSkills.map((row: { category: string; skills: string[] }) => {
      const staticCat = staticCatByTitle.get(row.category.toLowerCase());
      return {
        title: row.category,
        icon: staticCat?.icon ?? <Layers className="w-5 h-5" strokeWidth={1.5} />,
        color: staticCat?.color ?? "text-primary",
        skills: (row.skills || []).map((name: string) => {
          const known = staticSkillByName.get(name.toLowerCase());
          return {
            name,
            level: known?.level ?? 80,
            desc: known?.desc ?? "",
          };
        }),
      };
    });
  }, [dbSkills]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Umesh Darlami Magar",
    knowsAbout: skillCategories.flatMap((cat) => cat.skills.map((s) => s.name)),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Skills - Umesh Darlami" description="Technical skills and expertise of Umesh Darlami." schema={schema} />
      <Navbar />

      <main>
        <section className="relative overflow-hidden py-24 sm:py-32">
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
              className="space-y-16"
            >
              <SectionHeading
                eyebrow="Technical Expertise"
                title="Skills & Tools"
                description="Technologies I use to build scalable, maintainable software solutions."
                align="center"
                className="mb-4"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {displayCategories.map((category) => (
                  <Card key={category.title} className="p-8 group hover:border-primary/30 transition-colors duration-300">
                    <CardHeader className="pb-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-glow">
                          {category.icon}
                        </div>
                        <CardTitle className="text-xl">{category.title}</CardTitle>
                      </div>
                      <div className="flex w-full bg-secondary/50 rounded-xl h-1.5 overflow-hidden mb-6">
                        <div
                          className="h-full bg-primary transition-all duration-1000"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-5">
                      {category.skills.map((skill) => (
                        <div key={skill.name} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-foreground">{skill.name}</span>
                            <span className="text-xs font-mono text-muted-foreground tabular-nums">
                              {skill.level}%
                            </span>
                          </div>
                          <Progress value={skill.level} variant="default" className="h-2" />
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {skill.desc}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
                <SectionHeading
                  eyebrow="Proficiency Overview"
                  title="Skill Distribution"
                  description="Breakdown of expertise across technology domains."
                  align="left"
                  className="mb-8"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {displayCategories.map((cat) => {
                    const avg = Math.round(
                      cat.skills.reduce((sum, s) => sum + s.level, 0) / cat.skills.length
                    );
                    return (
                      <div key={cat.title} className="p-5 rounded-xl bg-secondary/30 border border-border/50">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-foreground">{cat.title}</span>
                          <span className="text-xs font-bold text-primary">{avg}%</span>
                        </div>
                        <Progress value={avg} variant="default" className="h-2" />
                        <div className="mt-3 flex justify-between text-xs text-muted-foreground font-mono">
                          <span>{cat.skills.length} technologies</span>
                          <span>{Math.min(...cat.skills.map(s => s.level))}% - {Math.max(...cat.skills.map(s => s.level))}% range</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Skills;
