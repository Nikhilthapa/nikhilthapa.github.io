import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, staggerContainer, viewport, hoverLift } from "@/lib/motion";
import { usePortfolio } from "@/contexts/portfolio-context";
import { getPortfolioIcon } from "@/lib/icon-map";

const Skills = () => {
  const { skillCategories, sections } = usePortfolio();
  const copy = sections.skills;
  return (
    <section id="skills" className="py-24 md:py-32 bg-background scroll-mt-16">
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
          variants={staggerContainer(0.08)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => {
            const Icon = getPortfolioIcon(category.icon);
            return (
              <motion.div key={category.id} variants={fadeInUp}>
                <motion.div whileHover={hoverLift} className="h-full">
                  <Card className="group h-full bg-card border-border transition-shadow duration-300 hover:shadow-elegant hover:border-primary/40">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="text-xs font-normal"
                          >
                            {skill}
                          </Badge>
                        ))}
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

export default Skills;