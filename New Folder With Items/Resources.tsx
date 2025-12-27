import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { sampleResources, departments } from "@/data/sampleData";
import { FileText, Video, BookOpen, Download, Star, User, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadResourceDialog } from "@/components/resources/UploadResourceDialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const typeIcons = {
  notes: BookOpen,
  pdf: FileText,
  video: Video,
  tutorial: BookOpen,
  ppt: FileText,
  "quick-revision": BookOpen,
};

const colorMap = {
  cse: { bg: "bg-cse-light", text: "text-cse", border: "border-cse/20", gradient: "gradient-cse" },
  ece: { bg: "bg-ece-light", text: "text-ece", border: "border-ece/20", gradient: "gradient-ece" },
  aids: { bg: "bg-aids-light", text: "text-aids", border: "border-aids/20", gradient: "gradient-aids" },
};

interface DbResource {
  id: string;
  title: string;
  description: string | null;
  type: string;
  department_id: string;
  subject_id: string;
  topic: string;
  file_url: string | null;
  video_url: string | null;
  uploader_name: string;
  downloads: number;
  rating: number;
  tags: string[];
  created_at: string;
}

const Resources = () => {
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dbResources, setDbResources] = useState<DbResource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching resources:", error);
    } else {
      setDbResources(data || []);
    }
    setLoading(false);
  };

  // Combine sample resources with DB resources
  const allResources = [
    ...dbResources.map((r) => ({
      id: r.id,
      title: r.title,
      description: r.description || "",
      type: r.type as "notes" | "pdf" | "video" | "tutorial",
      departmentId: r.department_id,
      subjectId: r.subject_id,
      topic: r.topic,
      uploadedBy: r.uploader_name,
      uploadedAt: r.created_at,
      downloads: r.downloads,
      rating: r.rating,
      tags: r.tags,
      videoUrl: r.video_url,
      fileUrl: r.file_url,
    })),
    ...sampleResources,
  ];

  const filteredResources = allResources.filter((resource) => {
    const matchesDept = selectedDept === "all" || resource.departmentId === selectedDept;
    const matchesType = selectedType === "all" || resource.type === selectedType;
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesType && matchesSearch;
  });

  const handleDownload = (resource: typeof allResources[0]) => {
    const fileUrl = 'fileUrl' in resource ? resource.fileUrl : null;
    const videoUrl = resource.videoUrl;
    
    if (fileUrl && typeof fileUrl === 'string') {
      window.open(fileUrl, '_blank');
    } else if (videoUrl && typeof videoUrl === 'string') {
      window.open(videoUrl, '_blank');
    } else {
      toast.info("Download link not available for this resource");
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
              Resource <span className="text-gradient">Library</span>
            </h1>
            <p className="text-muted-foreground">
              Browse and download study materials shared by students and seniors
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-card rounded-xl border border-border"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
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
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="notes">Notes</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="ppt">PPT</SelectItem>
                <SelectItem value="video">Video</SelectItem>
                <SelectItem value="tutorial">Tutorial</SelectItem>
                <SelectItem value="quick-revision">Quick Revision</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          {/* Upload CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-8 p-6 gradient-hero rounded-xl text-center"
          >
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">
              Have notes to share?
            </h3>
            <p className="text-primary-foreground/80 mb-4">
              Help your juniors by uploading your study materials
            </p>
            <UploadResourceDialog onSuccess={fetchResources} />
          </motion.div>

          {/* Resources Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading resources...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, index) => {
                const TypeIcon = typeIcons[resource.type];
                const colors = colorMap[resource.departmentId as keyof typeof colorMap] || colorMap.cse;

                return (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="group bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <div className={`h-1 ${colors.gradient}`} />
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`flex items-center gap-2 px-2 py-1 ${colors.bg} rounded-full`}>
                          <TypeIcon className={`w-3 h-3 ${colors.text}`} />
                          <span className={`text-xs font-medium ${colors.text} capitalize`}>{resource.type}</span>
                        </div>
                        <span className={`text-xs font-medium px-2 py-0.5 ${colors.bg} ${colors.text} rounded-full uppercase`}>
                          {resource.departmentId}
                        </span>
                      </div>

                      <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {resource.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {resource.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-0.5 bg-secondary text-muted-foreground rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <User className="w-3 h-3" />
                          <span className="truncate max-w-[100px]">{resource.uploadedBy}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span>{resource.rating}</span>
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="gap-1"
                            onClick={() => handleDownload(resource)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {!loading && filteredResources.length === 0 && (
            <div className="text-center py-20">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No resources found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Resources;
