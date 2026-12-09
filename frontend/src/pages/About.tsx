import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { useHighlights } from "@/hooks/usePortfolioData";
import * as LucideIcons from "lucide-react";
import {
  ArrowRight,
  MapPin,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const EASE = [0.22, 1, 0.36, 1] as const;

const journeySteps = [
  {
    year: "2024",
    title: "Started BCSIT at Liberty College",
    description:
      "Began the Bachelor of Computer Science & IT program in Kathmandu to build strong foundations in algorithms, databases, and software engineering.",
  },
  {
    year: "2024",
    title: "Full-stack web applications",
    description:
      "Built client portals, admin CMS dashboards, and relational PostgreSQL backends with React, TypeScript, and FastAPI.",
  },
  {
    year: "2025",
    title: "Freelance integrations & chatbots",
    description:
      "Delivered automated WhatsApp business agents, custom LLM assistants, and backend API integrations.",
  },
  {
    year: "Present",
    title: "AI workflows & production systems",
    description:
      "Focusing on RAG pipelines, reliable full-stack architecture, and maintainable developer tooling.",
  },
];

const milestones = [
  { number: "10+", label: "Projects completed" },
  { number: "2+ yrs", label: "Development experience" },
  { number: "4", label: "Core stack layers" },
  { number: "2024", label: "BCSIT cohort" },
];

const renderIcon = (item: any) => {
  const iconName = typeof item.icon === "string" ? item.icon : item.icon_name;
  const IconComponent =
    (iconName && (LucideIcons as any)[iconName]) ||
    (typeof item.icon === "function" ? item.icon : null) ||
    LucideIcons.Award;

  return <IconComponent className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />;
};

const About = () => {
  const { data: highlights = [], isLoading } = useHighlights();
  const [activeTab, setActiveTab] = useState<
    "expertise" | "highlights" | "education"
  >("expertise");

  const expertiseItems = [
    {
      title: "Full-stack web engineering",
      description:
        "Responsive web interfaces and REST APIs built with React, TypeScript, FastAPI, Node.js, and Supabase.",
      icon: LucideIcons.Code2,
      skills: ["React", "Next.js", "TypeScript", "FastAPI", "Express"],
    },
    {
      title: "AI integration & automation",
      description:
        "Large language model workflows, structured prompts, WhatsApp messaging queues, and custom chatbot logic.",
      icon: LucideIcons.Bot,
      skills: ["LangChain", "OpenAI API", "Prompt Design", "Agent Workflows"],
    },
    {
      title: "Databases & backend services",
      description:
        "Relational schemas, vector embeddings, authentication, and fast CRUD API routes.",
      icon: LucideIcons.Database,
      skills: ["PostgreSQL", "Supabase", "SQLAlchemy", "REST APIs", "pgvector"],
    },
    {
      title: "Interface systems",
      description:
        "Accessible layouts, design tokens, and purposeful UI transitions with Tailwind CSS and Framer Motion.",
      icon: LucideIcons.Layout,
      skills: ["Tailwind CSS", "Framer Motion", "Responsive Grid", "Design Tokens"],
    },
  ];

  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://umeshdarlami.com.np/about#webpage",
        url: "https://umeshdarlami.com.np/about",
        name: "About Umesh Darlami | Full-Stack Developer",
        description:
          "Read about Umesh Darlami's background, education (BCSIT student at Liberty College), key capabilities, and programming philosophy.",
        mainEntity: {
          "@type": "Person",
          name: "Umesh Darlami Magar",
          alternateName: "Umesh Darlami",
          jobTitle: "Full-Stack Developer & Software Engineer",
          alumniOf: {
            "@type": "EducationalOrganization",
            name: "Liberty College",
          },
        },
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
            name: "About",
            item: "https://umeshdarlami.com.np/about",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="About Umesh Darlami | Full-Stack Developer & Software Engineer"
        description="Read about Umesh Darlami's background, education (BCSIT student at Liberty College), key capabilities, and programming philosophy."
        keywords="About Umesh Darlami, Umesh Darlami education, Liberty College BCSIT, developer background, software engineer Nepal"
        schema={aboutSchema}
      />
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Sticky Profile Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-5">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-28 h-28 rounded-2xl overflow-hidden border border-border bg-secondary">
                    <img
                      src="/profile.png"
                      alt="Umesh Darlami"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-foreground tracking-tight">
                      Umesh Darlami
                    </h2>
                    <p className="text-xs font-mono text-muted-foreground mt-0.5">
                      Full-Stack Developer
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-border text-xs text-muted-foreground">
                  <div className="flex items-center gap-2.5 py-1">
                    <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>Kathmandu, Nepal</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1">
                    <GraduationCap className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>BCSIT, Liberty College</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-1">
                    <span className="w-2 h-2 rounded-full bg-[#16a34a] ml-1 mr-1 shrink-0" />
                    <span>Available for freelance & roles</span>
                  </div>
                </div>

                <div className="flex justify-center gap-2 pt-4 border-t border-border">
                  {[
                    { icon: Github, href: "https://github.com/UDM11", label: "GitHub" },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
                      label: "LinkedIn",
                    },
                    { icon: Mail, href: "mailto:darlamiumesh123@gmail.com", label: "Email" },
                    { icon: MessageSquare, href: "https://wa.me/9779863755744", label: "WhatsApp" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-lg border border-border bg-background hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150"
                    >
                      <social.icon className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Biography & Tabs */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-mono text-muted-foreground">About</p>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Umesh Darlami
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed">
                  I&apos;m a full-stack developer and BCSIT student at Liberty College in Kathmandu. I build web applications with React and FastAPI, design relational databases in PostgreSQL, and integrate language models into practical automation tools.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  My focus is straightforward software: clear data models, fast APIs, and interfaces that stay calm and usable on both desktop and mobile.
                </p>
              </div>

              {/* Tabs */}
              <div className="pt-6 border-t border-border space-y-6">
                <div className="inline-flex p-1 bg-card border border-border rounded-lg">
                  {(
                    [
                      { id: "expertise", label: "Core expertise" },
                      { id: "highlights", label: "Achievements" },
                      { id: "education", label: "Education" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 ${
                        activeTab === tab.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === "expertise" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {expertiseItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="p-5 rounded-xl border border-border bg-card space-y-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                        >
                          <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                            <Icon className="h-4 w-4" strokeWidth={1.5} />
                          </div>
                          <h3 className="font-medium text-base text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.skills.map((s) => (
                              <span
                                key={s}
                                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary text-foreground"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === "highlights" && (
                  <div className="space-y-3">
                    {isLoading ? (
                      Array.from({ length: 3 }).map((_, index) => (
                        <div
                          key={index}
                          className="border border-border bg-card rounded-xl p-5 flex gap-4"
                        >
                          <div className="w-9 h-9 rounded-lg bg-secondary shrink-0" />
                          <div className="space-y-2 flex-1">
                            <div className="h-4 w-1/3 bg-secondary rounded" />
                            <div className="h-3.5 w-5/6 bg-secondary rounded" />
                          </div>
                        </div>
                      ))
                    ) : highlights.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No highlights recorded yet.
                      </p>
                    ) : (
                      highlights.map((item, index) => (
                        <div
                          key={index}
                          className="p-5 rounded-xl border border-border bg-card flex items-start gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                        >
                          <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0 mt-0.5">
                            {renderIcon(item)}
                          </div>
                          <div>
                            <h3 className="font-medium text-base text-foreground mb-1">
                              {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "education" && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl border border-border bg-card space-y-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                      <span className="text-xs font-mono text-muted-foreground tabular-nums">
                        2024 – Present
                      </span>
                      <h3 className="font-medium text-base text-foreground">
                        Bachelor of Computer Science & Information Technology (BCSIT)
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground">
                        Liberty College · Kathmandu, Nepal
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                        Coursework covering software engineering, relational database management systems (RDBMS), data structures & algorithms, object-oriented programming, and API design.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl border border-border bg-card space-y-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                      <span className="text-xs font-mono text-muted-foreground tabular-nums">
                        Graduated 2023
                      </span>
                      <h3 className="font-medium text-base text-foreground">
                        High School (+2) Science — Computer Science Major
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                        Built foundational programming skills in C, mathematics, physics, and introductory web layout.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Journey Timeline */}
              <div className="pt-8 border-t border-border space-y-6">
                <div>
                  <p className="text-xs font-mono text-muted-foreground mb-1">
                    Timeline
                  </p>
                  <h2 className="text-2xl font-medium tracking-tight text-foreground">
                    Journey
                  </h2>
                </div>

                <div className="space-y-4 border-l border-border pl-5 ml-2">
                  {journeySteps.map((step, index) => (
                    <div key={index} className="relative">
                      <span className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-primary" />
                      <span className="text-xs font-mono text-muted-foreground tabular-nums">
                        {step.year}
                      </span>
                      <h3 className="text-base font-medium text-foreground mt-0.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div className="pt-8 border-t border-border space-y-6">
                <div>
                  <p className="text-xs font-mono text-muted-foreground mb-1">
                    Summary
                  </p>
                  <h2 className="text-2xl font-medium tracking-tight text-foreground">
                    At a glance
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {milestones.map((item) => (
                    <div
                      key={item.label}
                      className="p-4 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <div className="text-2xl font-medium text-foreground tabular-nums mb-1">
                        {item.number}
                      </div>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4">
                <div className="p-6 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-base font-medium text-foreground">
                      Want to work together
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Explore shipped projects or send a message directly.
                    </p>
                  </div>
                  <div className="flex gap-2.5 shrink-0">
                    <Button
                      className="h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5"
                      asChild
                    >
                      <Link to="/projects">
                        <span>View projects</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-10 px-4 rounded-lg border-border bg-background hover:bg-secondary text-xs font-medium"
                      asChild
                    >
                      <Link to="/contact">Contact</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
