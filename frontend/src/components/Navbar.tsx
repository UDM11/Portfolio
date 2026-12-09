import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  FolderOpen,
  Briefcase,
  Award,
  MessageCircle,
  Lock,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
  { name: "Login", href: "/admin" },
];

const getNavIcon = (name: string) => {
  const icons = {
    Home,
    About: User,
    Projects: FolderOpen,
    Experience: Briefcase,
    Skills: Award,
    Contact: MessageCircle,
    Login: Lock,
  };
  return icons[name as keyof typeof icons] || Home;
};

const NavLink = ({
  item,
  isActive,
}: {
  item: { name: string; href: string };
  isActive: boolean;
}) => {
  const IconComponent = getNavIcon(item.name);

  return (
    <Link
      to={item.href}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`h-9 px-3 rounded-lg inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 ${
        isActive
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
      }`}
    >
      <IconComponent className="h-4 w-4 shrink-0" strokeWidth={1.5} />
      <span>{item.name}</span>
    </Link>
  );
};

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const mainNavItems = navItems.filter((item) => item.name !== "Login");
  const loginItem = navItems.find((item) => item.name === "Login");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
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

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-150 ${
          scrolled
            ? "border-border bg-background/95 backdrop-blur-sm"
            : "border-border/60 bg-background/85 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-border bg-secondary shrink-0">
                <img
                  src="/profile.png"
                  alt="Umesh Darlami"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-base font-semibold tracking-tight text-foreground hidden sm:inline">
                Umesh Darlami
              </span>
              <span className="text-base font-semibold tracking-tight text-foreground sm:hidden">
                Umesh D.
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center gap-1">
              {mainNavItems.map((item) => (
                <NavLink
                  key={item.name}
                  item={item}
                  isActive={location.pathname === item.href}
                />
              ))}
            </div>

            {/* Right action */}
            <div className="flex items-center gap-2 shrink-0">
              {loginItem && (
                <div className="hidden lg:block">
                  <Link
                    to={loginItem.href}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className={`h-9 px-3 rounded-lg inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 ${
                      location.pathname === loginItem.href
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Lock className="h-4 w-4" strokeWidth={1.5} />
                    <span>{loginItem.name}</span>
                  </Link>
                </div>
              )}

              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle navigation menu"
                  className="h-9 w-9 rounded-lg border border-border bg-card text-foreground hover:bg-secondary"
                >
                  <Menu className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-[2px] z-[150]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-screen w-72 max-w-[85vw] bg-card border-l border-border p-5 z-[160] flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-md overflow-hidden border border-border">
                      <img
                        src="/profile.png"
                        alt="Umesh Darlami"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      Umesh Darlami
                    </span>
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

                <div className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.href;
                    const IconComponent = getNavIcon(item.name);
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`h-10 px-3 rounded-lg flex items-center gap-3 text-sm font-medium transition-colors duration-150 ${
                          isActive
                            ? "bg-secondary text-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                        }`}
                      >
                        <IconComponent className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex gap-2 justify-center">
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
                        className="w-9 h-9 rounded-lg border border-border bg-background hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-150"
                      >
                        <SocialIcon className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    );
                  })}
                </div>
                <p className="text-xs text-muted-foreground font-mono text-center">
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
