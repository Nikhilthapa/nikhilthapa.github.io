import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolio } from "@/contexts/portfolio-context";

const Footer = () => {
  const { person } = usePortfolio();
  const year = new Date().getFullYear();
  const firstName = person.name.split(" ")[0];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <a href="#home" className="font-display font-bold text-lg">
            {firstName}<span className="text-primary">.</span>
          </a>
          <p className="text-sm text-muted-foreground mt-1">
            {person.footerTagline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${person.email}`}
            aria-label="Email"
          >
            <Button variant="ghost" size="icon">
              <Mail className="h-4 w-4" />
            </Button>
          </a>
          <a
            href={person.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Button variant="ghost" size="icon">
              <Github className="h-4 w-4" />
            </Button>
          </a>
          <a
            href={person.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Button variant="ghost" size="icon">
              <Linkedin className="h-4 w-4" />
            </Button>
          </a>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="border-t border-border/60">
        <p className="max-w-6xl mx-auto px-6 py-5 text-center md:text-left text-xs text-muted-foreground font-mono">
          &copy; {year} {person.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;