import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { departments } from "@/data/sampleData";
import { 
  HandHelping, 
  Folder, 
  Github, 
  ExternalLink, 
  User, 
  MessageCircle,
  Filter,
  Search,
  Plus,
  FileText,
  Video
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { CreateHelpPostDialog } from "@/components/help/CreateHelpPostDialog";

const colorMap = {
  cse: { bg: "bg-cse-light", text: "text-cse", border: "border-cse/20", gradient: "gradient-cse" },
  ece: { bg: "bg-ece-light", text: "text-ece", border: "border-ece/20", gradient: "gradient-ece" },
  aids: { bg: "bg-aids-light", text: "text-aids", border: "border-aids/20", gradient: "gradient-aids" },
};

interface HelpPost {
  id: string;
  title: string;
  description: string | null;
  project_type: string;
  department_id: string;
  subject_id: string | null;
  help_type: string;
  status: string;
  file_url: string | null;
  video_url: string | null;
  github_url: string | null;
  tags: string[];
  user_id: string;
  created_at: string;
}

interface Profile {
  full_name: string;
  department: string;
}

const Help = () => {
  const { user } = useAuth();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<(HelpPost & { profile?: Profile })[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("need_help");

  useEffect(() => {
    fetchPosts();
  }, [activeTab]);

  const fetchPosts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("project_help")
      .select("*")
      .eq("help_type", activeTab)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching posts:", error);
      toast.error("Failed to load posts");
    } else {
      // Fetch profiles for each post
      const postsWithProfiles = await Promise.all(
        (data || []).map(async (post) => {
          const { data: profileData } = await supabase
            .from("profiles")
            .select("full_name, department")
            .eq("user_id", post.user_id)
            .maybeSingle();
          return { ...post, profile: profileData || undefined };
        })
      );
      setPosts(postsWithProfiles);
    }
    setLoading(false);
  };

  const filteredPosts = posts.filter((post) => {
    const matchesDept = selectedDept === "all" || post.department_id === selectedDept;
    const matchesType = selectedType === "all" || post.project_type === selectedType;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    return matchesDept && matchesType && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge variant="outline" className="border-green-500 text-green-500">Open</Badge>;
      case "in_progress":
        return <Badge variant="outline" className="border-yellow-500 text-yellow-500">In Progress</Badge>;
      case "resolved":
        return <Badge variant="outline" className="border-muted-foreground text-muted-foreground">Resolved</Badge>;
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2">
              Senior <span className="text-gradient">Help</span>
            </h1>
            <p className="text-muted-foreground">
              Get help from seniors with projects or share your materials to help juniors
            </p>
          </motion.div>

          {/* Info Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <HandHelping className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Connect with Seniors</h3>
                <p className="text-sm text-muted-foreground">
                  Stuck with a project? Ask seniors for help. Have completed projects? 
                  Share your materials and code to help juniors succeed.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="need_help" className="gap-2">
                <MessageCircle className="w-4 h-4" />
                Need Help
              </TabsTrigger>
              <TabsTrigger value="offering_help" className="gap-2">
                <Folder className="w-4 h-4" />
                Project Materials
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-card rounded-xl border border-border"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>{dept.shortName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Project Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="failed">Failed Project</SelectItem>
                <SelectItem value="incomplete">Incomplete Project</SelectItem>
                <SelectItem value="materials">Project Materials</SelectItem>
              </SelectContent>
            </Select>
            <CreateHelpPostDialog helpType={activeTab} onSuccess={fetchPosts} />
          </motion.div>

          {/* Posts Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading posts...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => {
                const colors = colorMap[post.department_id as keyof typeof colorMap] || colorMap.cse;

                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="group bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <div className={`h-1 ${colors.gradient}`} />
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-medium px-2 py-0.5 ${colors.bg} ${colors.text} rounded-full uppercase`}>
                          {post.department_id}
                        </span>
                        {getStatusBadge(post.status)}
                      </div>

                      <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      {post.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {post.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary" className="capitalize">
                          {post.project_type.replace("_", " ")}
                        </Badge>
                        {post.tags?.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-0.5 bg-secondary text-muted-foreground rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 mb-4">
                        {post.github_url && (
                          <a href={post.github_url} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="gap-1">
                              <Github className="w-3 h-3" />
                              GitHub
                            </Button>
                          </a>
                        )}
                        {post.file_url && (
                          <a href={post.file_url} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="gap-1">
                              <FileText className="w-3 h-3" />
                              Files
                            </Button>
                          </a>
                        )}
                        {post.video_url && (
                          <a href={post.video_url} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="outline" className="gap-1">
                              <Video className="w-3 h-3" />
                              Video
                            </Button>
                          </a>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="w-3 h-3" />
                          <span className="truncate max-w-[120px]">
                            {post.profile?.full_name || "Anonymous"}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {!loading && filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No posts found</h3>
              <p className="text-muted-foreground mb-4">Be the first to post!</p>
              <CreateHelpPostDialog helpType={activeTab} onSuccess={fetchPosts} />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Help;
