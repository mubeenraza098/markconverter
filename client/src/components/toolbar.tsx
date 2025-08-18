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
  showSettings,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // ✅ Vercel-safe: file ko text me read karo, phir /api/convert ko JSON bhejo
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      // 1) Local read
      const text = await file.text();

      // 2) Convert API ko JSON body
      const res = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text }),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || `Upload/convert failed (${res.status})`);
      }

      return { html: data.html as string, content: text, filename: file.name };
    },
    onSuccess: ({ html, content, filename }) => {
      onFileUpload(content, filename);
      toast({
        title: "Converted",
        description: `${filename} converted to HTML.`,
      });
      // NOTE: onFileUpload usually sets markdown in editor.
      // If you need HTML in preview here, lift a callback from parent.
      // Many apps pass a second callback; if you already have one, call it here.
      // e.g., onHtmlConverted?.(html)
      window.dispatchEvent(
        new CustomEvent("converted-html", { detail: { html } })
      );
    },
    onError: (err: any) => {
      toast({
        title: "Upload failed",
        description: err?.message || "Could not upload/convert file.",
        variant: "destructive",
      });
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
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          {/* Hidden file input */}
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
            className="bg-blue-600 hover:bg-blue-700 text-white"
            data-testid="button-upload-file"
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload File
          </Button>

          <Button
            variant="secondary"
            onClick={onToggleSettings}
            data-testid="button-settings"
          >
            <Settings className="mr-2 h-4 w-4" />
            {showSettings ? "Hide Settings" : "Settings"}
          </Button>

          <Button
            variant="destructive"
            onClick={onClear}
            data-testid="button-clear"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Button
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={onDownload}
            data-testid="button-download-html"
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
    </Card>
  );
}
