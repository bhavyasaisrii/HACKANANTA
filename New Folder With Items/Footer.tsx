import { Link } from "react-router-dom";
import { GraduationCap, Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 gradient-hero rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">
                Campus<span className="text-gradient">Hub</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Empowering students to share, learn, and grow together across departments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/resources" className="hover:text-primary transition-colors">Study Materials</Link></li>
              <li><Link to="/papers" className="hover:text-primary transition-colors">Question Papers</Link></li>
              <li><Link to="/experiences" className="hover:text-primary transition-colors">Experiences</Link></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-semibold mb-4">Departments</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/department/cse" className="hover:text-primary transition-colors">CSE</Link></li>
              <li><Link to="/department/ece" className="hover:text-primary transition-colors">ECE</Link></li>
              <li><Link to="/department/aids" className="hover:text-primary transition-colors">AIDS</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2024 CampusHub. Built with ❤️ for students.</p>
        </div>
      </div>
    </footer>
  );
};
