import { motion } from "framer-motion";
import { 
  BookOpen, 
  FileText, 
  Users, 
  Bot, 
  Calendar, 
  Briefcase,
  Upload,
  Lightbulb
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Resource Library",
    description: "Access notes, PDFs, videos, and tutorials organized by department and subject",
  },
  {
    icon: FileText,
    title: "Question Papers",
    description: "Previous year papers with AI-powered analysis of important topics",
  },
  {
    icon: Users,
    title: "Experience Archive",
    description: "Learn from seniors' placement, internship, and academic experiences",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Get instant help with academics, career guidance, and finding resources",
  },
  {
    icon: Upload,
    title: "Easy Sharing",
    description: "Upload and share your notes to help fellow students across departments",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    description: "AI-powered suggestions for relevant resources based on your interests",
  },
  {
    icon: Calendar,
    title: "Event Updates",
    description: "Stay updated with hackathons, workshops, and campus activities",
  },
  {
    icon: Briefcase,
    title: "Internship Hub",
    description: "Department-wise internship listings with preparation guidance",
  },
];

export const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need in <span className="text-gradient">One Place</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A complete platform designed to make your academic journey smoother and more collaborative
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
