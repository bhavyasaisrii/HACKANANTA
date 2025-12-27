import { motion } from "framer-motion";
import { FileText, Video, BookOpen, Download, Star, User } from "lucide-react";
import { sampleResources } from "@/data/sampleData";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const typeIcons = {
  notes: BookOpen,
  pdf: FileText,
  video: Video,
  tutorial: BookOpen,
};

const colorMap = {
  cse: { bg: "bg-cse-light", text: "text-cse", border: "border-cse/20" },
  ece: { bg: "bg-ece-light", text: "text-ece", border: "border-ece/20" },
  aids: { bg: "bg-aids-light", text: "text-aids", border: "border-aids/20" },
};

export const ResourcesPreview = () => {
  const featuredResources = sampleResources.slice(0, 4);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Trending <span className="text-gradient">Resources</span>
            </h2>
            <p className="text-muted-foreground">
              Most downloaded notes, videos, and tutorials from our community
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/resources">
              Browse All Resources
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredResources.map((resource, index) => {
            const TypeIcon = typeIcons[resource.type];
            const colors = colorMap[resource.departmentId as keyof typeof colorMap];

            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Top Color Bar */}
                <div className={`h-1 ${resource.departmentId === "cse" ? "gradient-cse" : resource.departmentId === "ece" ? "gradient-ece" : "gradient-aids"}`} />
                
                <div className="p-5">
                  {/* Type Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex items-center gap-2 px-2 py-1 ${colors.bg} rounded-full`}>
                      <TypeIcon className={`w-3 h-3 ${colors.text}`} />
                      <span className={`text-xs font-medium ${colors.text} capitalize`}>{resource.type}</span>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 ${colors.bg} ${colors.text} rounded-full uppercase`}>
                      {resource.departmentId}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 bg-secondary text-muted-foreground rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span className="truncate max-w-[80px]">{resource.uploadedBy}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Download className="w-3 h-3" />
                        <span>{resource.downloads}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
