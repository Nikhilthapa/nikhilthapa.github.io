import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, staggerContainer, viewport, hoverLift } from "@/lib/motion";
import { usePortfolio } from "@/contexts/portfolio-context";
import { getPortfolioIcon } from "@/lib/icon-map";

const Projects = () => {
  const { projects, sections } = usePortfolio();
  const copy = sections.projects;
  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-gradient-secondary scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => {
            const Icon = getPortfolioIcon(project.icon);
            return (
              <motion.div key={project.id} variants={fadeInUp} className="h-full">
                <motion.div whileHover={hoverLift} className="h-full">
                  <Card
                    className={`group h-full flex flex-col bg-card border-border transition-shadow duration-300 hover:shadow-elegant ${
                      project.featured
                        ? "border-primary/40 shadow-elegant"
                        : "hover:border-primary/30"
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {project.role}
                        </Badge>
                        {project.featured && (
                          <Badge className="text-xs bg-gradient-primary text-primary-foreground border-0">
                            AI
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </CardHeader>

                    <CardContent className="flex-1 flex flex-col">
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3 text-foreground">
                          Key Responsibilities:
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {project.responsibilities.map((resp) => (
                            <li key={resp} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold mb-3 text-foreground">
                          Technologies:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 mt-auto">
                        <button
                          type="button"
                          disabled
                          className="flex-1 inline-flex items-center justify-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm font-medium text-muted-foreground/60 cursor-not-allowed"
                        >
                          <Github className="h-4 w-4" />
                          Private
                        </button>
                        <button
                          type="button"
                          disabled
                          className="flex-1 inline-flex items-center justify-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm font-medium text-muted-foreground/60 cursor-not-allowed"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Internal
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;