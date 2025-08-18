import { useCallback, useMemo } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
  onHtmlConverted?: (html: string) => void; // ✅ New prop to pass converted HTML to preview
}

export function MarkdownEditor({ value, onChange, isLoading, onHtmlConverted }: MarkdownEditorProps) {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  }, [onChange]);

  const stats = useMemo(() => {
    const lines = value.split("\n").length;
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    const chars = value.length;
    return { lines, words, chars };
  }, [value]);

  // ✅ File Upload Handler
const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const text = await file.text();

  const response = await fetch("/api/convert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text }),
  });

const data = await response.json();
console.log("API Response:", data);   // ✅ Debug ke liye log add kiya

if (data.success) {
  onChange(text); // editor me uploaded markdown ka text show karega
  if (onHtmlConverted) onHtmlConverted(data.html); // preview me HTML render karega
} else {
  alert("Upload failed: " + data.error);
}
};


  return (
    <Card className="overflow-hidden p-4 space-y-3">
      {/* ✅ Upload Button */}
      <input
        type="file"
        accept=".md,.markdown,.txt"
        onChange={handleFileUpload}
        className="mb-3"
      />

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <Textarea
          value={value}
          onChange={handleChange}
          placeholder="Type your Markdown here..."
          className="h-64"
        />
      )}

      <div className="text-sm text-gray-500">
        {stats.lines} lines · {stats.words} words · {stats.chars} chars
      </div>
    </Card>
  );
}
