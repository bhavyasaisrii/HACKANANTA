import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { departments } from "@/data/sampleData";
import { toast } from "sonner";

interface UploadPaperDialogProps {
  onSuccess?: () => void;
}

export function UploadPaperDialog({ onSuccess }: UploadPaperDialogProps) {
  const { user, profile } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    departmentId: profile?.department || "cse",
    subjectId: "",
    year: new Date().getFullYear(),
    examType: "end-semester" as "mid-semester" | "end-semester" | "internals" | "expected",
    paperType: "previous" as "previous" | "expected",
    importantTopics: "",
    repeatedQuestions: "",
  });
  const [file, setFile] = useState<File | null>(null);

  const selectedDepartment = departments.find((d) => d.id === formData.departmentId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !profile) {
      toast.error("Please login to upload papers");
      return;
    }

    if (!formData.title || !formData.subjectId) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!file) {
      toast.error("Please select a file to upload");
      return;
    }

    setLoading(true);

    try {
      let fileUrl = null;

      const fileExt = file.name.split('.').pop();
      const filePath = `papers/${user.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('resources')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: urlData } = supabase.storage
        .from('resources')
        .getPublicUrl(filePath);

      fileUrl = urlData.publicUrl;

      // Insert paper record
      const { error: insertError } = await supabase
        .from('question_papers')
        .insert({
          title: formData.title,
          department_id: formData.departmentId,
          subject_id: formData.subjectId,
          year: formData.year,
          exam_type: formData.examType,
          paper_type: formData.paperType,
          important_topics: formData.importantTopics.split(",").map((t) => t.trim()).filter(Boolean),
          repeated_questions: formData.repeatedQuestions.split("\n").map((q) => q.trim()).filter(Boolean),
          file_url: fileUrl,
          uploaded_by: user.id,
          uploader_name: profile.full_name || "Anonymous",
        });

      if (insertError) {
        throw insertError;
      }

      toast.success("Question paper uploaded successfully!");
      setOpen(false);
      setFormData({
        title: "",
        departmentId: profile?.department || "cse",
        subjectId: "",
        year: new Date().getFullYear(),
        examType: "end-semester",
        paperType: "previous",
        importantTopics: "",
        repeatedQuestions: "",
      });
      setFile(null);
      onSuccess?.();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload question paper");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <Button variant="outline" disabled>
        <Upload className="w-4 h-4 mr-2" />
        Login to Upload
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="w-4 h-4 mr-2" />
          Upload Paper
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Question Paper</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., DSA End Semester 2024"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Department *</Label>
              <Select
                value={formData.departmentId}
                onValueChange={(value) => setFormData({ ...formData, departmentId: value, subjectId: "" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.id}>
                      {dept.shortName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject *</Label>
              <Select
                value={formData.subjectId}
                onValueChange={(value) => setFormData({ ...formData, subjectId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {selectedDepartment?.subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="year">Year *</Label>
              <Input
                id="year"
                type="number"
                min={2015}
                max={new Date().getFullYear() + 1}
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label>Exam Type *</Label>
              <Select
                value={formData.examType}
                onValueChange={(value: any) => setFormData({ ...formData, examType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mid-semester">Mid Semester</SelectItem>
                  <SelectItem value="end-semester">End Semester</SelectItem>
                  <SelectItem value="internals">Internals</SelectItem>
                  <SelectItem value="expected">Expected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Paper Type *</Label>
              <Select
                value={formData.paperType}
                onValueChange={(value: any) => setFormData({ ...formData, paperType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="previous">Previous Year</SelectItem>
                  <SelectItem value="expected">Expected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Question Paper File *</Label>
            <Input
              id="file"
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="importantTopics">Important Topics (comma-separated)</Label>
            <Input
              id="importantTopics"
              value={formData.importantTopics}
              onChange={(e) => setFormData({ ...formData, importantTopics: e.target.value })}
              placeholder="Dynamic Programming, Trees, Graphs"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="repeatedQuestions">Repeated Questions (one per line)</Label>
            <Textarea
              id="repeatedQuestions"
              value={formData.repeatedQuestions}
              onChange={(e) => setFormData({ ...formData, repeatedQuestions: e.target.value })}
              placeholder="What is Binary Search Tree?&#10;Explain Dijkstra's Algorithm"
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload Paper
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
