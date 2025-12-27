import { motion } from "framer-motion";
import { FileText, Download, Star, TrendingUp } from "lucide-react";
import { sampleQuestionPapers } from "@/data/sampleData";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const colorMap = {
  cse: { bg: "bg-cse-light", text: "text-cse", border: "border-cse/20" },
  ece: { bg: "bg-ece-light", text: "text-ece", border: "border-ece/20" },
  aids: { bg: "bg-aids-light", text: "text-aids", border: "border-aids/20" },
};

export const QuestionPapersPreview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Previous Year <span className="text-gradient">Question Papers</span>
            </h2>
            <p className="text-muted-foreground">
              AI-analyzed papers highlighting important topics and repeated questions
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/papers">
              View All Papers
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleQuestionPapers.map((paper, index) => {
            const colors = colorMap[paper.departmentId as keyof typeof colorMap];
            
            return (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 bg-card rounded-xl border ${colors.border} hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <FileText className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium px-2 py-0.5 ${colors.bg} ${colors.text} rounded-full uppercase`}>
                        {paper.departmentId}
                      </span>
                      <span className="text-xs text-muted-foreground">{paper.year}</span>
                    </div>
                    <h3 className="font-semibold mb-2 truncate">{paper.title}</h3>
                    
                    {/* AI Analysis */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        <span className="text-xs text-muted-foreground">Important Topics:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {paper.importantTopics.slice(0, 3).map((topic) => (
                          <span key={topic} className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{paper.repeatedQuestions.length} repeated Q's</span>
                      </div>
                      <Button size="sm" variant="ghost" className="gap-1">
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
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
