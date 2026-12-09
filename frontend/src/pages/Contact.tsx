import { motion } from "framer-motion";
import { Send, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useContactInfo, useSendMessage } from "@/hooks/usePortfolioData";
import * as LucideIcons from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const EASE = [0.22, 1, 0.36, 1] as const;

const responseStandards = [
  { number: "< 24h", label: "Typical response time" },
  { number: "UTC+5:45", label: "Kathmandu timezone" },
  { number: "Direct", label: "Email & WhatsApp access" },
  { number: "Open", label: "Freelance & full-time roles" },
];

const BUDGET_TIERS = [
  { label: "< NPR 30k", value: "< NPR 30,000" },
  { label: "NPR 30k – 50k", value: "NPR 30,000 - 50,000" },
  { label: "NPR 50k – 100k", value: "NPR 50,000 - 100,000" },
  { label: "NPR 100k+", value: "NPR 100,000+" },
];

const TIMELINE_OPTIONS = [
  { label: "ASAP", value: "ASAP" },
  { label: "1–2 weeks", value: "1-2 weeks" },
  { label: "1 month", value: "1 month" },
  { label: "Flexible", value: "Flexible" },
];

const renderContactIcon = (item: any) => {
  const iconName = typeof item.icon === "string" ? item.icon : item.icon_name;
  const IconComponent =
    (iconName && (LucideIcons as any)[iconName]) ||
    (typeof item.icon === "function" ? item.icon : null) ||
    LucideIcons.Mail;

  return (
    <IconComponent className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
  );
};

const ContactForm = () => {
  const { toast } = useToast();
  const sendMessage = useSendMessage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    budget: "",
    timeline: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendMessage.mutateAsync({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: `${formData.message}\n\nBudget: ${
          formData.budget || "Unspecified"
        }\nTimeline: ${formData.timeline || "Unspecified"}`,
      });

      toast({
        title: "Message sent",
        description: "Thank you for reaching out. I will reply within 24 hours.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        budget: "",
        timeline: "",
      });
    } catch {
      toast({
        title: "Failed to send message",
        description: "Something went wrong. Please try again or use email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="mb-6">
        <h2 className="text-lg font-medium text-foreground">Send a message</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Share your project scope, timeline, or question.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground block">
              Name
            </label>
            <Input
              placeholder="Your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="h-10 rounded-lg bg-background border-border text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground block">
              Email
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="h-10 rounded-lg bg-background border-border text-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground block">
            Subject
          </label>
          <Input
            placeholder="Project inquiry or role"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            required
            className="h-10 rounded-lg bg-background border-border text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-foreground block">
              Estimated budget
            </label>
            <div className="grid grid-cols-2 gap-2">
              {BUDGET_TIERS.map((tier) => (
                <button
                  key={tier.value}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, budget: tier.value })
                  }
                  className={`py-2 px-2.5 text-xs font-medium rounded-lg border transition-colors duration-150 text-center ${
                    formData.budget === tier.value
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-background border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-foreground block">
              Desired timeline
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, timeline: opt.value })
                  }
                  className={`py-2 px-2.5 text-xs font-medium rounded-lg border transition-colors duration-150 text-center ${
                    formData.timeline === opt.value
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-background border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground block">
            Message
          </label>
          <Textarea
            placeholder="Tell me about your project, goals, and requirements"
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
            className="bg-background border-border rounded-lg resize-none text-sm leading-relaxed"
          />
        </div>

        <Button
          type="submit"
          className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
          disabled={isSubmitting}
        >
          <Send className="h-4 w-4" strokeWidth={1.5} />
          <span>{isSubmitting ? "Sending..." : "Submit inquiry"}</span>
        </Button>
      </form>
    </div>
  );
};

const Contact = () => {
  const { data: contactInfo = [], isLoading } = useContactInfo();

  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://umeshdarlami.com.np/contact#webpage",
        url: "https://umeshdarlami.com.np/contact",
        name: "Contact Umesh Darlami | Freelance & Collaboration",
        description:
          "Get in touch with Umesh Darlami for full-stack development projects, custom AI integrations, freelance work, or general inquiries.",
        mainEntity: {
          "@type": "Person",
          name: "Umesh Darlami Magar",
          email: "mailto:darlamiumesh123@gmail.com",
          jobTitle: "Full-Stack Developer",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "freelance inquiry",
            email: "darlamiumesh123@gmail.com",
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
            name: "Contact",
            item: "https://umeshdarlami.com.np/contact",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Contact Umesh Darlami | Freelance & Collaboration"
        description="Get in touch with Umesh Darlami for full-stack development projects, custom AI integrations, freelance work, or general inquiries."
        keywords="contact Umesh Darlami, hire developer Nepal, freelance software engineer, chatbot consultation"
        schema={contactSchema}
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
                  Contact
                </p>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Get in touch
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Reach out for full-stack web builds, FastAPI backends, or custom AI chatbot integrations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Button
                  size="lg"
                  className="h-10 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
                  asChild
                >
                  <a href="#contact-form">
                    <span>Send inquiry</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-10 px-4 rounded-lg border-border bg-background hover:bg-secondary text-foreground text-sm font-medium gap-2"
                  asChild
                >
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=darlamiumesh123@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Mail className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                    <span>Direct email</span>
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Standards */}
        <section className="py-10 border-b border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {responseStandards.map((item) => (
                <div
                  key={item.label}
                  className="p-5 rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <div className="text-xl sm:text-2xl font-medium text-foreground tabular-nums mb-1">
                    {item.number}
                  </div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Channels + Form */}
        <section id="contact-form" className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-muted-foreground">
                    Channels
                  </p>
                  <h2 className="text-2xl font-medium tracking-tight text-foreground">
                    Direct contact
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Use the form or reach out directly via any of the channels below.
                  </p>
                </div>

                {isLoading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-border bg-card flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-lg bg-secondary shrink-0" />
                        <div className="space-y-1.5 flex-1">
                          <div className="h-3 w-16 bg-secondary rounded" />
                          <div className="h-4 w-40 bg-secondary rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {contactInfo.map((item: any, index: number) => (
                      <a
                        key={item.title || index}
                        href={item.href}
                        target={
                          item.href?.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.href?.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="p-4 rounded-xl border border-border bg-card hover:border-foreground/20 transition-colors duration-150 flex items-center gap-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0">
                          {renderContactIcon(item)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground">
                            {item.title}
                          </p>
                          <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors duration-150">
                            {item.value}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0"
                          strokeWidth={1.5}
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
