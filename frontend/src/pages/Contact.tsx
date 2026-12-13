import { motion } from "framer-motion";
import { Award, Code, Link as LinkIcon, Loader2, Mail, MapPin, Send, Clock, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading, Reveal } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { useSendMessage } from "@/hooks/usePortfolioData";
import { useState } from "react";
import { Link } from "react-router-dom";

const EASE = [0.23, 1, 0.32, 1] as const;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const sendMessage = useSendMessage();
  const isSubmitting = sendMessage.isPending;
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage.mutate(formData, {
      onSuccess: () => {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      },
      onError: () => setSubmitStatus("error"),
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Contact - Umesh Darlami"
        description="Get in touch with Umesh Darlami for freelance projects, full-time roles, or collaborations."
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
              {/* Left: Contact Form */}
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionHeading
                    eyebrow="Get in Touch"
                    title="Let's Build Something Great"
                    description="Have a project in mind? I'd love to hear about it. Send me a message and I'll respond as soon as possible."
                    align="left"
                    className="mb-10"
                  />
                </Reveal>

                <Reveal delay={0.1}>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-foreground">Full Name</label>
                        <Input
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-foreground">Email Address</label>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-foreground">Subject</label>
                      <Input
                        placeholder="Project inquiry, collaboration, or job opportunity"
                        value={formData.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-foreground">Message</label>
                      <Textarea
                        placeholder="Tell me about your project, timeline, and budget..."
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        rows={5}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2 shadow-glow disabled:opacity-70"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" strokeWidth={1.5} />
                          <span>Send Message</span>
                        </>
                      )}
                    </Button>
                  </form>

                  {submitStatus === "success" && (
                    <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
                      <div>
                        <h4 className="font-medium text-emerald-600 dark:text-emerald-400">Message Sent!</h4>
                        <p className="text-xs text-emerald-500 dark:text-emerald-400 mt-0.5">
                          Thank you for reaching out. I'll get back to you shortly.
                        </p>
                      </div>
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="mt-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center text-destructive">
                        <span className="w-2 h-2 rounded-full bg-destructive" />
                      </span>
                      <div>
                        <h4 className="font-medium text-destructive">Something went wrong</h4>
                        <p className="text-xs text-destructive/80 mt-0.5">
                          Please try again or email me directly.
                        </p>
                      </div>
                    </div>
                  )}
                </Reveal>
              </div>

              {/* Right: Contact Info */}
              <div className="lg:col-span-5 space-y-6">
                <Reveal delay={0.2}>
                  <Card className="p-6">
                    <CardHeader>
                      <CardTitle className="text-lg">Contact Details</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-6">
                      <div className="flex items-start gap-4">
                        <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">Email</p>
                          <a
                            href="mailto:darlamiumesh123@gmail.com"
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            darlamiumesh123@gmail.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">Location</p>
                          <p className="text-sm text-muted-foreground">Kathmandu, Nepal</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">Timezone</p>
                          <p className="text-sm text-muted-foreground">UTC+5:45 (NPT)</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>

                <Reveal delay={0.3}>
                  <Card className="p-6">
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-4">
                      <Link
                        to="/projects"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                      >
                        <Code className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>View My Projects</span>
                      </Link>
                      <Link
                        to="/about"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                      >
                        <Award className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>Learn More About Me</span>
                      </Link>
                      <a
                        href="https://github.com/UDM11"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                      >
                        <LinkIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>GitHub Profile</span>
                      </a>
                    </CardContent>
                  </Card>
                </Reveal>

                <Reveal delay={0.4}>
                  <Card className="p-6 bg-secondary/30 border border-border/50">
                    <CardHeader>
                      <CardTitle className="text-lg">Available For</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">Freelance Projects</p>
                          <p className="text-xs text-muted-foreground">Short-term and project-based work</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">Full-Time Roles</p>
                          <p className="text-xs text-muted-foreground">Permanent engineering positions</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-sm font-medium text-foreground">AI Consulting</p>
                          <p className="text-xs text-muted-foreground">LLM integration and automation</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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

export default Contact;
