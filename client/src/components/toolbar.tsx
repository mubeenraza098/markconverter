import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, Trash2, Settings, Download } from "lucide-react";

interface ToolbarProps {
  onFileUpload: (content: string, filename: string) => void;
  onClear: () => void;
  onDownload: () => void;
  onToggleSettings: () => void;
  showSettings: boolean;
}

export function Toolbar({ 
  onFileUpload, 
  onClear, 
  onDownload, 
  onToggleSettings, 
  showSettings 
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }
      
      return await response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        onFileUpload(data.content, data.file.filename);
      } else {
        toast({
          title: "Upload Error",
          description: data.error,
          variant: "destructive",
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Upload Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['.md', '.markdown', '.txt'];
    const ext = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (!validTypes.includes(ext)) {
      toast({
        title: "Invalid File Type",
        description: "Please select a .md, .markdown, or .txt file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select a file smaller than 10MB.",
        variant: "destructive",
      });
      return;
    }

    uploadMutation.mutate(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="shadow-sm border-slate-200/50 bg-white/50 backdrop-blur-sm rounded-2xl p-6 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <Input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,.txt"
            onChange={handleFileChange}
            className="hidden"
            data-testid="input-file-upload"
          />
          
          <Button
            onClick={handleUploadClick}
            disabled={uploadMutation.isPending}
            className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm font-medium"
            data-testid="button-upload-file"
          >
            <Upload className="mr-2 h-4 w-4" />
            {uploadMutation.isPending ? "Uploading..." : "Upload .md File"}
          </Button>
          
          <Button
            variant="outline"
            onClick={onClear}
            className="border-slate-200 hover:bg-slate-50 rounded-xl"
            data-testid="button-clear-editor"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <Button
            variant={showSettings ? "default" : "outline"}
            onClick={onToggleSettings}
            className={`rounded-xl ${showSettings ? "bg-slate-900 text-white" : "border-slate-200 hover:bg-slate-50"}`}
            data-testid="button-toggle-settings"
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          
          <Button
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm font-medium"
            onClick={onDownload}
            data-testid="button-download-html"
          >
            <Download className="mr-2 h-4 w-4" />
            Download HTML
          </Button>
        </div>
      </div>
    </Card>
  );
}
