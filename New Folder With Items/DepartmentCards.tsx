import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Code, Cpu, Brain, ArrowRight } from "lucide-react";
import { departments } from "@/data/sampleData";

const iconMap = {
  Code: Code,
  Cpu: Cpu,
  Brain: Brain,
};

const colorClasses = {
  cse: {
    bg: "bg-cse-light",
    text: "text-cse",
    gradient: "gradient-cse",
    border: "border-cse/20",
    hover: "hover:border-cse/40",
  },
  ece: {
    bg: "bg-ece-light",
    text: "text-ece",
    gradient: "gradient-ece",
    border: "border-ece/20",
    hover: "hover:border-ece/40",
  },
  aids: {
    bg: "bg-aids-light",
    text: "text-aids",
    gradient: "gradient-aids",
    border: "border-aids/20",
    hover: "hover:border-aids/40",
  },
};

export const DepartmentCards = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your <span className="text-gradient">Department</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access department-specific resources, question papers, and connect with seniors from your field
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {departments.map((dept, index) => {
            const Icon = iconMap[dept.icon as keyof typeof iconMap];
            const colors = colorClasses[dept.color];

            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/department/${dept.id}`}>
                  <div
                    className={`group relative p-6 rounded-2xl bg-card border-2 ${colors.border} ${colors.hover} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 ${colors.gradient} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-1">{dept.shortName}</h3>
                    <p className={`text-sm ${colors.text} font-medium mb-2`}>
                      {dept.name}
                    </p>
                    <p className="text-muted-foreground text-sm mb-4">
                      {dept.description}
                    </p>

                    {/* Subjects preview */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {dept.subjects.slice(0, 3).map((subject) => (
                        <span
                          key={subject.id}
                          className={`text-xs px-2 py-1 ${colors.bg} ${colors.text} rounded-full`}
                        >
                          {subject.name.split(" ").slice(0, 2).join(" ")}
                        </span>
                      ))}
                    </div>

                    {/* Arrow */}
                    <div className={`flex items-center gap-1 ${colors.text} text-sm font-medium`}>
                      <span>Explore Resources</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
