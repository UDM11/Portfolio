import { motion } from "framer-motion";
import {
  Briefcase,
  Code,
  Github,
  Linkedin,
  Layers,
  Database,
  Globe,
  Mail,
  MapPin,
  Clock,
  GraduationCap,
  Award,
  Sparkles,
  GitBranch,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const EASE = [0.23, 1, 0.32, 1] as const;

const experienceItems = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Independent",
    period: "2023 – Present",
    location: "Kathmandu, Nepal",
    type: "Freelance",
    description:
      "Building custom web applications, REST APIs, and AI chatbot integrations for clients. Specializing in React, FastAPI, and LLM workflows.",
    highlights: [
      "Delivered 10+ full-stack projects for international clients",
      "Built WhatsApp-integrated AI customer support bots",
      "Implemented PostgreSQL databases with Supabase",
    ],
    tech: ["React", "FastAPI", "PostgreSQL", "Supabase", "OpenAI"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Tech Studio Nepal",
    period: "2022 – 2023",
    location: "Kathmandu, Nepal",
    type: "Internship",
    description:
      "Developed responsive user interfaces and integrated third-party APIs for client websites and web applications.",
    highlights: [
      "Converted Figma designs to responsive React components",
      "Integrated REST APIs and handled asynchronous data",
      "Optimized page load performance by 35%",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "API Integration"],
  },
];

const educationItems = [
  {
    degree: "Bachelor of Computer Science & Information Technology (BCSIT)",
    institution: "Liberty College",
    period: "2022 – Present",
    location: "Kathmandu, Nepal",
    description:
      "Focused on software engineering, database systems, and web development. Active participant in coding clubs and hackathons.",
    highlights: [
      "Coursework: Data Structures, Algorithms, Database Management, Web Engineering",
      "Developed capstone project: AI-powered attendance system",
      "Dean's List recipient",
    ],
  },
  {
    degree: "Higher Secondary Education (10+2)",
    institution: "GoldenGate International College",
    period: "2020 – 2022",
    location: "Kathmandu, Nepal",
    description:
      "Science stream with focus on computer science and mathematics.",
    highlights: [
      "Secured distinction in Computer Science",
      "Participated in inter-school programming competitions",
    ],
  },
];

const About = () => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Umesh Darlami Magar",
    jobTitle: "Full-Stack Developer & Software Engineer",
    knowsAbout: ["Software Engineering", "Full-stack Development", "React", "FastAPI", "AI Integration"],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="About Me - Umesh Darlami"
        description="Learn more about Umesh Darlami, a full-stack developer and BCSIT student based in Kathmandu, Nepal."
        schema={aboutSchema}
      />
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
              <div className="lg:col-span-4">
                <div className="sticky top-24">
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden border border-border shadow-lg">
                      <img src="/profile.png" alt="Umesh Darlami" className="w-full h-full object-cover" />
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shadow-xl">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse-soft_2s_infinite]" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-display font-bold tracking-tight text-foreground">
                      Umesh Darlami Magar
                    </h2>
                    <p className="text-sm font-medium text-primary tracking-tight uppercase">
                      Full-Stack Developer
                    </p>
                    <div className="w-full flex items-center justify-center gap-2 px-4">
                      <Badge variant="outline" className="text-xs">Available for hire</Badge>
                      <Badge variant="ghost" className="text-xs">Kathmandu, NP</Badge>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50 border border-border/50">
                      <MapPin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span className="text-sm text-muted-foreground">Kathmandu, Nepal</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50 border border-border/50">
                      <Mail className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <a
                        href="mailto:darlamiumesh123@gmail.com"
                        className="text-sm text-primary hover:underline"
                      >
                        darlamiumesh123@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/50 border border-border/50">
                      <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span className="text-sm text-muted-foreground">UTC+5:45 (NPT)</span>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    {[
                      { icon: <Github className="w-5 h-5" />, href: "https://github.com/UDM11" },
                      { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/" },
                    ].map((social) => (
                      <a
                        key={social.href}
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

              <div className="lg:col-span-8 space-y-10">
                <Reveal className="mb-6">
                  <SectionHeading
                    eyebrow="About Me"
                    title="Who I Am"
                    description="I'm a passionate full-stack developer who loves building elegant, functional digital experiences. I bridge the gap between design and engineering, creating products that are both beautiful and performant."
                    align="left"
                  />
                </Reveal>

                <Reveal delay={0.1} className="mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-5">
                      <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Briefcase className="w-5 h-5" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-lg font-bold text-foreground">Professional Focus</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          I specialize in building full-stack web applications with React on the frontend
                          and FastAPI/Python on the backend. I'm passionate about AI integration, creating
                          intelligent chatbots, and automating workflows with LLMs.
                        </p>
                      </div>

                      <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                            <Code className="w-5 h-5" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-lg font-bold text-foreground">Technical Approach</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          I write clean, maintainable code with TypeScript, prioritize accessibility,
                          and follow best practices for performance and security. Every project is
                          built to scale and designed for the end user.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Layers className="w-5 h-5" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-lg font-bold text-foreground">What I Build</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>E-commerce platforms & marketplaces</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>SaaS products & dashboards</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>AI chatbots & automation workflows</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>RESTful APIs & microservices</span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                            <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                          </div>
                          <h3 className="text-lg font-bold text-foreground">Currently Learning</h3>
                        </div>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>Advanced LangGraph agent patterns</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>System design & distributed systems</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" strokeWidth={1.5} />
                            <span>Cloud infrastructure (AWS/GCP)</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Experience Timeline */}
                <Reveal delay={0.2}>
                  <SectionHeading
                    eyebrow="Experience"
                    title="Professional Journey"
                    description="A timeline of my work experience and key roles."
                    align="left"
                    className="mb-8"
                  />
                  <div className="relative space-y-10">
                    <div className="absolute inset-y-0 left-[24px] w-[2px] bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />
                    {experienceItems.map((item, idx) => (
                      <div
                        key={item.role}
                        className="relative pl-12 group"
                      >
                        <div className="absolute left-[18px] top-2 w-4 h-4 rounded-full bg-primary border-2 border-background shadow-glow" />
                        <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8">
                          <div className="flex-shrink-0 w-24 text-right lg:text-left">
                            <span className="text-xs font-mono font-bold text-primary">{item.period}</span>
                            <span className="block mt-1 text-xs text-muted-foreground">
                              {item.type}
                            </span>
                          </div>
                          <div className="flex-1 space-y-3">
                            <div>
                              <h3 className="text-lg font-bold text-foreground">{item.role}</h3>
                              <p className="text-sm font-medium text-muted-foreground">{item.company}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{item.location}</p>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {item.tech.map((t) => (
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
                <Reveal delay={0.3}>
                  <SectionHeading
                    eyebrow="Education"
                    title="Academic Background"
                    description="My formal education and continuous learning journey."
                    align="left"
                    className="mb-8"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {educationItems.map((edu) => (
                      <Card key={edu.degree} className="p-6">
                        <CardHeader>
                          <div className="flex items-center gap-3 mb-3">
                            <GraduationCap className="w-5 h-5 text-primary" strokeWidth={1.5} />
                            <CardTitle className="text-lg">{edu.degree}</CardTitle>
                          </div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {edu.institution}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {edu.period} · {edu.location}
                          </p>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            {edu.description}
                          </p>
                          <div className="space-y-2">
                            {edu.highlights.map((h, i) => (
                              <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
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
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
