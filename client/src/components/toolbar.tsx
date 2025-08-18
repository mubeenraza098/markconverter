import { useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, Trash2, Settings, Download } from "lucide-react";
import { marked } from "marked";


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
  showSettings,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // ✅ Vercel-safe: file ko text me read karo, phir /api/convert ko JSON bhejo
 const uploadMutation = useMutation({
  mutationFn: async (file: File) => {
    // Read file locally
    const text = await file.text();
    // Client-side convert
    const html = marked(text);
    return { html, content: text, filename: file.name };
  },
  onSuccess: ({ html, content, filename }) => {
    onFileUpload(content, filename); // editor me markdown set
    // preview ko HTML dene ke liye (agar parent listen kar raha ho)
    window.dispatchEvent(new CustomEvent("converted-html", { detail: { html } }));
  },
  onError: (err: any) => {
    console.error("UPLOAD ERROR:", err);
  },
});


  const handlePickFile = () => fileInputRef.current?.click();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadMutation.mutate(file);
    // reset input so same filename can be selected again
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
     <Card className="p-4 border border-gray-200">
      {/* Mobile: column; Desktop: EXACT row with space-between */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        {/* LEFT GROUP (Upload / Settings / Clear) */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <Input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,.txt"
            className="hidden"
            onChange={handleInputChange}
            data-testid="input-file"
          />

          <Button
            onClick={handlePickFile}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto"
            data-testid="button-upload-file"
            aria-label="Upload Markdown file"
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload File
          </Button>

          <Button
            variant="secondary"
            onClick={onToggleSettings}
            data-testid="button-settings"
            className="w-full sm:w-auto"
            aria-pressed={showSettings}
            aria-label="Toggle settings"
          >
            <Settings className="mr-2 h-4 w-4" />
            {showSettings ? "Hide Settings" : "Settings"}
          </Button>

          <Button
            variant="destructive"
            onClick={onClear}
            data-testid="button-clear"
            className="w-full sm:w-auto"
            aria-label="Clear editor"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>

        {/* RIGHT GROUP (Download stays to the far right on desktop) */}
        <div className="flex sm:ml-auto">
          <Button
            className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto"
            onClick={onDownload}
            data-testid="button-download-html"
            aria-label="Download HTML"
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
    </Card>
  );
}
