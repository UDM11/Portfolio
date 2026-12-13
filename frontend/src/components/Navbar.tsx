import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Github,
  Linkedin,
  Mail,
  Lock,
  Home,
  User,
  FolderOpen,
  Briefcase,
  Award,
  MessageCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const EASE = [0.23, 1, 0.32, 1] as const;

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Skills", href: "/skills", icon: Award },
  { name: "Contact", href: "/contact", icon: MessageCircle },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const initial = stored || system;
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/85 shadow-soft backdrop-blur-md"
            : "border-b border-border/60 bg-background/70 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand */}
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-2.5"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="relative flex shrink-0">
                <div
                  className="w-9 h-9 rounded-xl overflow-hidden border border-border bg-secondary transition-transform duration-300 group-hover:scale-[1.03]"
                >
                  <img src="/profile.png" alt="Umesh Darlami" className="w-full h-full object-cover" />
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-0.5 rounded-xl opacity-0 blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(var(--primary) / 0.45), transparent 60%)",
                  }}
                />
              </div>
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
                  Umesh Darlami
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                  Full-Stack Developer
                </span>
              </span>
              <span className="font-display text-[15px] font-bold tracking-tight text-foreground sm:hidden">
                Umesh D.
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-0.5 lg:flex">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className={cn(
                      "relative h-9 rounded-xl px-3.5 text-sm font-medium transition-all duration-200 inline-flex items-center gap-2",
                      isActive(item.href)
                        ? "bg-card shadow-soft border border-border text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                    )}
                  >
                    <IconComponent className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                className="h-9 w-9"
              >
                {theme === "light" ? <Moon className="h-4 w-4" strokeWidth={1.5} /> : <Sun className="h-4 w-4" strokeWidth={1.5} />}
              </Button>
              <Link
                to="/admin"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="h-9 rounded-xl px-4 text-sm font-medium transition-all duration-200 inline-flex items-center gap-2 border border-border bg-card text-foreground hover:bg-secondary hover:text-foreground"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Admin</span>
              </Link>
            </div>

            {/* Right action */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle navigation menu"
                  className="h-9 w-9 rounded-xl border border-border bg-card text-foreground hover:bg-secondary"
                >
                  <Menu className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-primary via-accent to-primary/40"
        />
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[150] bg-foreground/20 backdrop-blur-[4px] sm:backdrop-blur-md"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: EASE }}
              className="fixed top-0 right-0 z-[160] flex h-screen w-72 max-w-[90vw] flex-col justify-between border-l border-border bg-card p-6 shadow-modal"
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 overflow-hidden rounded-lg border border-border">
                      <img src="/profile.png" alt="Umesh Darlami" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-foreground">Umesh Darlami</span>
                      <span className="text-xs font-mono text-muted-foreground">Full-Stack Developer</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="h-8 w-8 rounded-lg border border-border text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </Button>
                </div>

                <div className="space-y-0.5">
                  {navItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={cn(
                          "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-all duration-200",
                          isActive(item.href)
                            ? "border border-border bg-secondary text-foreground shadow-soft"
                            : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
                        )}
                      >
                        <IconComponent className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={toggleTheme}
                    className="w-full justify-between"
                  >
                    <span>{theme === "light" ? "Light Mode" : "Dark Mode"}</span>
                    {theme === "light" ? <Moon className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />}
                  </Button>
                  <Link
                    to="/admin"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="mt-3 block w-full text-center py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-border bg-card text-foreground hover:bg-secondary hover:text-foreground"
                  >
                    Admin Panel
                  </Link>
                </div>
              </div>

              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex justify-center gap-3">
                  {[
                    { icon: Github, href: "https://github.com/UDM11", label: "GitHub" },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/umesh-darlami-magar-a96a37284/",
                      label: "LinkedIn",
                    },
                    { icon: Mail, href: "mailto:darlamiumesh123@gmail.com", label: "Email" },
                  ].map((social) => {
                    const SocialIcon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
                      >
                        <SocialIcon className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    );
                  })}
                </div>
                <p className="text-center font-mono text-xs text-muted-foreground">
                  Kathmandu, Nepal
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
