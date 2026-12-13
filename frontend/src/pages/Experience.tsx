import { motion } from "framer-motion";
import {
  Briefcase,
  Clock,
  Github,
  MapPin,
  Mail,
  Link as LinkIcon,
  GraduationCap,
  Award,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";

const EASE = [0.23, 1, 0.32, 1] as const;

const experienceItems = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Independent / Self-Employed",
    period: "2023 – Present",
    location: "Kathmandu, Nepal",
    type: "Freelance",
    description:
      "Building custom web applications, REST APIs, and AI chatbot integrations for clients worldwide. Specializing in React, FastAPI, PostgreSQL, and LLM workflows.",
    highlights: [
      "Delivered 10+ full-stack projects for international clients across US, UK, and Nepal",
      "Built WhatsApp-integrated AI customer support bots with RAG architecture",
      "Implemented production-ready PostgreSQL databases with Supabase and RLS policies",
      "Architected RESTful APIs with JWT authentication and role-based access control",
    ],
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase", "OpenAI", "Twilio", "Docker"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Tech Studio Nepal",
    period: "2022 – 2023",
    location: "Kathmandu, Nepal",
    type: "Internship",
    description:
      "Developed responsive user interfaces and integrated third-party APIs for client websites and e-commerce platforms.",
    highlights: [
      "Converted Figma designs into responsive React components with pixel-perfect accuracy",
      "Integrated REST APIs and handled asynchronous data loading and error states",
      "Optimized frontend bundle size and improved page load performance by 35%",
      "Collaborated with designers and backend engineers in an agile environment",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "API Integration", "Git"],
  },
];

const educationItems = [
  {
    degree: "Bachelor of Computer Science & Information Technology (BCSIT)",
    institution: "Liberty College",
    period: "2022 – Present",
    location: "Kathmandu, Nepal",
    description:
      "Focused on software engineering, database systems, algorithms, and web development. Active participant in coding clubs and university hackathons.",
    highlights: [
      "Relevant coursework: Data Structures, Algorithms, Database Management, Web Engineering, Software Architecture",
      "Capstone project: AI-powered student attendance system using facial recognition",
      "Dean's List recipient for academic excellence",
    ],
  },
  {
    degree: "Higher Secondary Education (10+2) - Science",
    institution: "GoldenGate International College",
    period: "2020 – 2022",
    location: "Kathmandu, Nepal",
    description:
      "Completed higher secondary education with computer science and mathematics as core subjects.",
    highlights: [
      "Secured distinction in Computer Science",
      "Represented college in inter-school programming competitions",
      "Founded student coding club with 50+ members",
    ],
  },
];

const skills = [
  { name: "React", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Next.js", level: 85, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Frontend" },
  { name: "Framer Motion", level: 88, category: "Frontend" },
  { name: "FastAPI", level: 90, category: "Backend" },
  { name: "Node.js & Express", level: 85, category: "Backend" },
  { name: "PostgreSQL", level: 82, category: "Backend" },
  { name: "Supabase", level: 88, category: "Backend" },
  { name: "RESTful APIs", level: 95, category: "Backend" },
  { name: "OpenAI API", level: 90, category: "AI & Automation" },
  { name: "LangChain", level: 85, category: "AI & Automation" },
  { name: "RAG Systems", level: 82, category: "AI & Automation" },
  { name: "AI Agents", level: 80, category: "AI & Automation" },
  { name: "WhatsApp Automation", level: 92, category: "AI & Automation" },
  { name: "Docker", level: 78, category: "Cloud & DevOps" },
  { name: "Git & GitHub", level: 90, category: "Cloud & DevOps" },
  { name: "Linux", level: 80, category: "Cloud & DevOps" },
  { name: "AWS", level: 72, category: "Cloud & DevOps" },
  { name: "Vercel & Render", level: 88, category: "Cloud & DevOps" },
];

const Experience = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Umesh Darlami Magar",
    knowsFor: ["Software Engineering", "Full-stack Development"],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Experience - Umesh Darlami" description="Professional experience and work history of Umesh Darlami." schema={schema} />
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              {/* Left Column: Summary */}
              <div className="lg:col-span-4">
                <div className="sticky top-24">
                  <Reveal>
                    <SectionHeading
                      eyebrow="Overview"
                      title="Experience at a Glance"
                      description="A summary of my professional background and time in the industry."
                      align="left"
                    />
                  </Reveal>

                  <div className="mt-8 space-y-6">
                    <div className="p-5 rounded-2xl border border-border bg-card shadow-soft">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-3xl font-display font-bold text-foreground">2+</span>
                        <span className="text-sm font-medium text-muted-foreground">Years</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Professional experience in full-stack development and software engineering
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-border bg-card shadow-soft">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-3xl font-display font-bold text-foreground">10+</span>
                        <span className="text-sm font-medium text-muted-foreground">Projects</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Full-stack applications, APIs, and AI integrations delivered
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-border bg-card shadow-soft">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-3xl font-display font-bold text-foreground">UTC+5:45</span>
                        <span className="text-sm font-medium text-muted-foreground">NPT</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Based in Kathmandu, Nepal · Available for remote work
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-border bg-card shadow-soft">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-3xl font-display font-bold text-foreground">Open</span>
                        <span className="text-sm font-medium text-muted-foreground">to Work</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Freelance, contract, and full-time opportunities
                      </p>
                    </div>
                  </div>

                  <div className="mt-10">
                    <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
                      Contact
                    </p>
                    <div className="space-y-3">
                      <a
                        href="mailto:darlamiumesh123@gmail.com"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-background hover:bg-secondary hover:text-primary transition-all duration-300"
                      >
                        <Mail className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span className="text-sm text-foreground">darlamiumesh123@gmail.com</span>
                      </a>
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-background">
                        <MapPin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span className="text-sm text-foreground">Kathmandu, Nepal</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    {[
                      { icon: <Github className="w-5 h-5" />, href: "https://github.com/UDM11", label: "GitHub" },
                      { icon: <LinkIcon className="w-5 h-5" />, href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/", label: "LinkedIn" },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl border border-border bg-background flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="lg:col-span-8 space-y-10">
                {/* Professional Experience */}
                <Reveal delay={0.1}>
                  <SectionHeading
                    eyebrow="Work Experience"
                    title="Professional Roles"
                    description="My work history and key contributions at each position."
                    align="left"
                    className="mb-8"
                  />
                  <div className="relative space-y-12">
                    <div className="absolute inset-y-0 left-[24px] w-[2px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent" />
                    {experienceItems.map((exp, idx) => (
                      <div key={exp.role} className="relative pl-12 group">
                        <div className="absolute left-[18px] top-3 w-4 h-4 rounded-full bg-primary border-2 border-background shadow-glow" />
                        <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                          <div className="flex-shrink-0 w-24 text-right lg:text-left">
                            <span className="text-xs font-mono font-bold text-primary">{exp.period}</span>
                            <span className="block mt-1 text-xs text-muted-foreground">
                              {exp.type} · {exp.location}
                            </span>
                          </div>
                          <div className="flex-1 space-y-4">
                            <div>
                              <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                              <p className="text-sm font-medium text-muted-foreground">{exp.company}</p>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {exp.description}
                            </p>
                            <div className="space-y-3 mt-4">
                              {exp.highlights.map((h, i) => (
                                <div key={i} className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed">
                                  <span className="mt-[3px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                  <span>{h}</span>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-5">
                              {exp.tech.map((t) => (
                                <Badge key={t} variant="outline" className="text-xs">
                                  {t}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>

                {/* Education */}
                <Reveal delay={0.2}>
                  <SectionHeading
                    eyebrow="Education"
                    title="Academic Background"
                    description="Formal education and academic achievements."
                    align="left"
                    className="mb-8"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {educationItems.map((edu) => (
                      <Card key={edu.degree} className="p-6 hover:border-primary/30 transition-colors">
                        <CardHeader className="pb-4">
                          <div className="flex items-center gap-3 mb-3">
                            <GraduationCap className="w-5 h-5 text-primary" strokeWidth={1.5} />
                            <CardTitle className="text-lg">{edu.degree}</CardTitle>
                          </div>
                          <p className="text-sm font-medium text-muted-foreground">{edu.institution}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {edu.period} · {edu.location}
                          </p>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                            {edu.description}
                          </p>
                          <div className="space-y-2">
                            {edu.highlights.map((h, i) => (
                              <div key={i} className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed">
                                <span className="mt-[3px] w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </Reveal>

                {/* Skills Breakdown */}
                <Reveal delay={0.3}>
                  <SectionHeading
                    eyebrow="Skills"
                    title="Technical Proficiency"
                    description="My expertise across different technology domains."
                    align="left"
                    className="mb-8"
                  />
                  <div className="space-y-6">
                    {["Frontend", "Backend", "AI & Automation", "Cloud & DevOps"].map((cat) => {
                      const catSkills = skills.filter((s) => s.category === cat);
                      const avgLevel = Math.round(catSkills.reduce((sum, s) => sum + s.level, 0) / catSkills.length);
                      return (
                        <div key={cat} className="space-y-3">
                          <div className="flex justify-between items-baseline">
                            <span className="text-sm font-bold text-foreground">{cat}</span>
                            <span className="text-xs font-mono text-muted-foreground">{avgLevel}%</span>
                          </div>
                          <Progress value={avgLevel} variant="default" className="h-2.5" />
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {catSkills.map((s) => (
                              <div key={s.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-xs">
                                <span className="text-foreground font-medium">{s.name}</span>
                                <span className="text-muted-foreground font-mono">{s.level}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Reveal>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Experience;
