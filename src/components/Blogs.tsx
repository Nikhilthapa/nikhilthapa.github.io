import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Newspaper, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, staggerContainer, viewport, hoverLift } from "@/lib/motion";

const blogs = [
  {
    title: "Publish/Subscribe Model Explained (Like You're Building It Tomorrow)",
    platform: "Medium",
    description:
      "A practical, no-fluff walkthrough of the publish/subscribe pattern — how producers, brokers, and consumers fit together, and how you'd actually reach for it while designing a real system.",
    tags: ["System Design", "Messaging", "Distributed Systems"],
    url: "https://medium.com/@nikhilsinghthapa13nov/publish-subscribe-model-explained-like-youre-building-it-tomorrow-3111d0d34624",
  },
];

const Blogs = () => {
  return (
    <section
      id="blogs"
      className="py-24 md:py-32 bg-background scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Writing"
          title="Technical Blogs"
          subtitle="Notes and deep-dives on backend architecture, system design, and AI tooling — published on Medium."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {blogs.map((blog) => (
            <motion.div key={blog.title} variants={fadeInUp} className="h-full">
              <motion.div whileHover={hoverLift} className="h-full">
                <a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <Card className="group h-full flex flex-col bg-card border-border transition-shadow duration-300 hover:shadow-card hover:border-primary/30">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Newspaper className="h-6 w-6" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {blog.platform}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">
                        {blog.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {blog.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full pointer-events-none"
                        >
                          Read on Medium
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blogs;
