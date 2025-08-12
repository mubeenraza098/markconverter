import { useState, useCallback, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Moon, Sun, HelpCircle, Settings, Eye, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toolbar } from "@/components/toolbar";
import { SettingsPanel } from "@/components/settings-panel";
import { MarkdownEditor } from "@/components/markdown-editor";
import { HtmlPreview } from "@/components/html-preview";
import { useIsMobile } from "@/hooks/use-mobile";

interface ConversionSettings {
  cssFramework: "none" | "bootstrap" | "tailwind";
  codeHighlighting: "none" | "prism" | "highlight";
  theme: "default" | "github" | "minimal";
  customUrl: string;
}

export default function MarkdownConverter() {
  const [markdown, setMarkdown] = useState(`# Welcome to Mark2HTML

Type your Markdown here...

## Features
- **Real-time preview**
- *Live conversion*
- Code blocks supported
- And much more!

\`\`\`javascript
console.log('Hello, World!');
\`\`\`

### Lists
1. Numbered lists
2. Are supported
3. As well

- Bullet points
- Work too
- And nested items
  - Like this
  - And this

### Links and Images
[Visit GitHub](https://github.com)

> This is a blockquote
> It can span multiple lines

**Bold text** and *italic text* are supported.

---

That's it! Start typing to see the magic happen.`);
  
  const [html, setHtml] = useState("");
  const [settings, setSettings] = useState<ConversionSettings>({
    cssFramework: "none",
    codeHighlighting: "none",
    theme: "default",
    customUrl: "babay"
  });
  const [showSettings, setShowSettings] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeView, setActiveView] = useState<"editor" | "preview">("editor");
  
  const { toast } = useToast();
  const isMobile = useIsMobile();

  const convertMutation = useMutation({
    mutationFn: async ({ content, settings }: { content: string; settings: ConversionSettings }) => {
      const { customUrl, ...otherSettings } = settings;
      const response = await apiRequest("POST", "/api/convert", { 
        content, 
        customUrl: customUrl || undefined,
        settings: otherSettings 
      });
      return await response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        setHtml(data.html);
      } else {
        toast({
          title: "Conversion Error",
          description: data.error,
          variant: "destructive",
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Conversion Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const handleMarkdownChange = useCallback((value: string) => {
    setMarkdown(value);
  }, []);

  const handleFileUpload = useCallback((content: string, filename: string) => {
    setMarkdown(content);
    toast({
      title: "File Uploaded",
      description: `${filename} has been loaded successfully.`,
    });
  }, [toast]);

  const handleClear = useCallback(() => {
    setMarkdown("");
    setHtml("");
    toast({
      title: "Editor Cleared",
      description: "Both editor and preview have been cleared.",
    });
  }, [toast]);

  const handleDownload = useCallback(() => {
    if (!html) {
      toast({
        title: "Nothing to Download",
        description: "Please convert some Markdown first.",
        variant: "destructive",
      });
      return;
    }

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "converted.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Download Started",
      description: "Your HTML file is being downloaded.",
    });
  }, [html, toast]);

  const toggleTheme = useCallback(() => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  }, [isDark]);

  const showHelp = useCallback(() => {
    toast({
      title: "Mark2HTML Help",
      description: "Upload a .md file or type Markdown in the editor. The preview updates in real-time. Use settings to customize HTML output.",
    });
  }, [toast]);

  // Convert markdown whenever content or settings change
  useEffect(() => {
    if (markdown.trim()) {
      convertMutation.mutate({ content: markdown, settings });
    } else {
      setHtml("");
    }
  }, [markdown, settings]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-slate-200/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-slate-900 to-slate-700 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fas fa-markdown text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">Mark2HTML</h1>
                <p className="text-sm text-slate-500 font-medium">Markdown to HTML Converter</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {isMobile && (
                <div className="flex bg-slate-100 rounded-xl p-1">
                  <Button
                    variant={activeView === "editor" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveView("editor")}
                    className={`rounded-lg ${activeView === "editor" ? "bg-white shadow-sm" : "hover:bg-slate-200"}`}
                    data-testid="button-view-editor"
                  >
                    <Edit className="h-4 w-4" />
                    <span className="ml-1 hidden sm:inline">Edit</span>
                  </Button>
                  <Button
                    variant={activeView === "preview" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveView("preview")}
                    className={`rounded-lg ${activeView === "preview" ? "bg-white shadow-sm" : "hover:bg-slate-200"}`}
                    data-testid="button-view-preview"
                  >
                    <Eye className="h-4 w-4" />
                    <span className="ml-1 hidden sm:inline">Preview</span>
                  </Button>
                </div>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="rounded-xl hover:bg-slate-100"
                data-testid="button-toggle-theme"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={showHelp}
                className="rounded-xl hover:bg-slate-100"
                data-testid="button-show-help"
              >
                <HelpCircle className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <Toolbar
          onFileUpload={handleFileUpload}
          onClear={handleClear}
          onDownload={handleDownload}
          onToggleSettings={() => setShowSettings(!showSettings)}
          showSettings={showSettings}
        />

        {/* Settings Panel */}
        {showSettings && (
          <SettingsPanel
            settings={settings}
            onChange={setSettings}
          />
        )}

        {/* Editor Container */}
        <div className={`grid gap-8 h-[calc(100vh-320px)] ${
          isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
        }`}>
          {/* Markdown Editor */}
          {(!isMobile || activeView === "editor") && (
            <MarkdownEditor
              value={markdown}
              onChange={handleMarkdownChange}
              isLoading={convertMutation.isPending}
            />
          )}

          {/* HTML Preview */}
          {(!isMobile || activeView === "preview") && (
            <HtmlPreview
              html={html}
              isLoading={convertMutation.isPending}
            />
          )}
        </div>
      </main>
    </div>
  );
}
