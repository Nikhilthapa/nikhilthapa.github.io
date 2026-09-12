import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink, Download } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, staggerContainer, viewport, hoverLift } from "@/lib/motion";

const certifications = [
  {
    title: "Claude with Anthropic",
    issuer: "Anthropic",
    description:
      "Completed training on building and working with Claude, covering prompting, tool use, and best practices for developing with Anthropic's models.",
    file: "/certifications/claude_with_anthropic.pdf",
  },
  {
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    description:
      "Completed training on designing and building agent skills, covering core concepts for extending AI agents with reusable capabilities.",
    file: "/certifications/intro_agent_skill.pdf",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 md:py-32 bg-gradient-secondary scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Continuous learning"
          title="Certifications"
          subtitle="Credentials earned to stay current with modern AI tooling and best practices."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.title} variants={fadeInUp} className="h-full">
              <motion.div whileHover={hoverLift} className="h-full">
                <Card className="group h-full flex flex-col bg-card border-border transition-shadow duration-300 hover:shadow-card">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Award className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {cert.issuer}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-auto">
                      <a
                        href={cert.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[120px]"
                      >
                        <Button variant="outline" size="sm" className="w-full">
                          <ExternalLink className="h-4 w-4" />
                          View
                        </Button>
                      </a>
                      <a
                        href={cert.file}
                        download
                        className="flex-1 min-w-[120px]"
                      >
                        <Button size="sm" className="w-full">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
