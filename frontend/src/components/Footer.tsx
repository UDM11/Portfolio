import { Github, Linkedin, Mail, MapPin, Clock, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Skills", href: "/skills" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    "Frontend Engineering",
    "Backend & API Development",
    "Full-Stack Web Applications",
    "Database Architecture",
    "AI & Chatbot Integration",
  ];

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/UDM11", icon: Github },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
      icon: Linkedin,
    },
    {
      name: "Email",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=darlamiumesh123@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card">
      {/* Top accent line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-border bg-secondary">
                <img src="/profile.png" alt="Umesh Darlami" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-foreground">
                  Umesh Darlami
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  Full-Stack Developer
                </span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Crafting digital experiences with React, FastAPI, and AI. Based in Kathmandu, Nepal.
            </p>
            <div className="flex flex-col gap-2 font-mono text-xs tabular-nums text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.5} />
                <span>Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.5} />
                <span>UTC+5:45 (NPT)</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-all duration-200 hover:text-foreground hover:translate-x-1"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Capabilities
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </h4>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
              Open to freelance and full-time opportunities. Let's build something great.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const SocialIcon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="card-lift flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all duration-300 hover:text-primary hover:border-primary/40 hover:-translate-y-1"
                  >
                    <SocialIcon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div
          aria-hidden
          className="pointer-events-none select-none absolute -bottom-20 left-1/2 -translate-x-1/2 text-center font-display text-[10vw] font-black leading-none tracking-tight text-foreground/[0.03] lg:text-[8rem] md:text-[6rem]"
        >
          UMESH
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Umesh Darlami. All rights reserved.</span>
          <div className="flex items-center gap-2 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-[pulse-soft_2s_infinite]" />
            <span>Built with React & FastAPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
