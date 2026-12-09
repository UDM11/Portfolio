import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Asia/Kathmandu",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      } as const;
      setLocalTime(new Date().toLocaleTimeString("en-US", options));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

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
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
          {/* Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-border bg-secondary shrink-0">
                <img
                  src="/profile.png"
                  alt="Umesh Darlami"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-base font-semibold tracking-tight text-foreground">
                Umesh Darlami
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Full-stack developer building React interfaces, FastAPI services, and custom AI workflows.
            </p>
            <div className="flex flex-col gap-2 text-xs text-muted-foreground font-mono tabular-nums">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>{localTime || "--:--"} NPT</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium text-foreground mb-3">Navigation</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-medium text-foreground mb-3">Capabilities</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm text-muted-foreground">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-medium text-foreground mb-3">Connect</h4>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Reach out on GitHub, LinkedIn, or by email.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-9 h-9 rounded-lg border border-border bg-background hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground font-mono">
          <span>© 2026 Umesh Darlami</span>
          <span>Kathmandu, Nepal</span>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
