import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, staggerContainer, viewport, hoverLift } from "@/lib/motion";
import { usePortfolio } from "@/contexts/portfolio-context";
import { getPortfolioIcon } from "@/lib/icon-map";

const Achievements = () => {
  const { achievements, experience, sections } = usePortfolio();
  const impactCopy = sections.experienceImpact;
  const timelineTitle = sections.experienceTimeline.title;
  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-background scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow={impactCopy.eyebrow}
          title={impactCopy.title}
          subtitle={impactCopy.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
        >
          {achievements.map((achievement) => {
            const Icon = getPortfolioIcon(achievement.icon);
            return (
              <motion.div key={achievement.id} variants={fadeInUp}>
                <motion.div whileHover={hoverLift} className="h-full">
                  <Card className="group h-full bg-card border-border transition-shadow duration-300 hover:shadow-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="h-7 w-7" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center flex-wrap gap-3 mb-3">
                            <h3 className="text-lg font-semibold">
                              {achievement.title}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {achievement.badge}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground leading-relaxed mb-3">
                            {achievement.description}
                          </p>
                          <div className="text-sm font-medium text-primary">
                            {achievement.metrics}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeInUp}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            {timelineTitle}
          </motion.h3>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer(0.12)}
            className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-border"
          >
            {experience.map((exp) => (
              <motion.div key={exp.id} variants={fadeInUp} className="relative pl-10">
                <span className="absolute left-[11px] top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary ring-4 ring-background" />
                <Card className="hover:shadow-card transition-shadow duration-300 bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                      <h4 className="text-lg font-semibold">
                        {exp.position}
                      </h4>
                      <Badge variant="secondary" className="w-fit font-mono text-xs">
                        {exp.period}
                      </Badge>
                    </div>
                    <h5 className="text-base font-medium text-primary mb-2">
                      {exp.company}
                    </h5>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;