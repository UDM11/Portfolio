import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const WhatsAppButton = () => {
  const whatsappNumber = "+9779863755744";
  const message = "Hi, I'm interested in discussing a project with you.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="fixed bottom-4 right-4 z-[110]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.08)] whitespace-nowrap"
            >
              WhatsApp
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Umesh on WhatsApp"
          className="w-11 h-11 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.14)] transition-colors duration-150 active:scale-[0.97]"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
};

export default WhatsAppButton;
