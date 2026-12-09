import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Terminal } from "lucide-react";
import SEO from "@/components/SEO";

const DiagnosticsConsole = ({ pathname }: { pathname: string }) => {
  return (
    <div className="rounded-2xl border border-[#1e2433] bg-[#0b0d14] text-[#eef0f5] shadow-[0_12px_32px_rgba(11,13,20,0.14)] overflow-hidden w-full max-w-md mx-auto text-left">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#11141c]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8]">
          <Terminal className="w-3.5 h-3.5 text-[#e5484d]" strokeWidth={1.5} />
          <span>route_status.log</span>
        </div>
        <div className="w-10" />
      </div>

      <div className="p-5 font-mono text-xs leading-relaxed space-y-1">
        <div className="text-[#7a8296]">$ cat route_status.log</div>
        <div className="text-[#a3a9b8]">&gt; Resolving router path...</div>
        <div className="text-[#e5484d]">
          &gt; Error: route &quot;{pathname}&quot; not found
        </div>
        <div className="text-[#a3a9b8]">&gt; Status: 404 (Not Found)</div>
        <div className="text-[#4cc38a]">
          &gt; Next: return home or navigate back
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.08] bg-[#11141c] font-mono text-[11px] text-[#7a8296]">
        <span>HTTP 404</span>
        <span>Router</span>
      </div>
    </div>
  );
};

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-16">
      <SEO
        title="404 - Page Not Found | Umesh Darlami"
        description="The page you are looking for does not exist or has been moved."
      />

      <div className="max-w-md w-full mx-auto text-center space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-mono text-muted-foreground tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The route you requested does not exist or has been moved.
          </p>
        </div>

        <DiagnosticsConsole pathname={location.pathname} />

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-11 px-5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium gap-2"
          >
            <Link to="/">
              <Home className="w-4 h-4" strokeWidth={1.5} />
              <span>Return home</span>
            </Link>
          </Button>

          <Button
            onClick={() => window.history.back()}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto h-11 px-5 rounded-lg border-border bg-card hover:bg-secondary text-foreground text-sm font-medium gap-2"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Previous page</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
