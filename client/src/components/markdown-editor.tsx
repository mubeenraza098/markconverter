import { useCallback, useMemo } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
}

export function MarkdownEditor({ value, onChange, isLoading }: MarkdownEditorProps) {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  }, [onChange]);

  const stats = useMemo(() => {
    const lines = value.split('\n').length;
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    const chars = value.length;
    return { lines, words, chars };
  }, [value]);

  return (
    <Card className="overflow-hidden flex flex-col shadow-material">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <i className="fab fa-markdown text-text-secondary"></i>
          <span className="text-sm font-medium text-text-primary">Markdown Input</span>
          {isLoading && <Skeleton className="h-4 w-4 rounded-full" />}
        </div>
        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <span data-testid="text-line-count">{stats.lines} lines</span>
          <span>•</span>
          <span data-testid="text-word-count">{stats.words} words</span>
          <span>•</span>
          <span data-testid="text-char-count">{stats.chars} chars</span>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <Textarea
          value={value}
          onChange={handleChange}
          className="w-full h-full font-mono text-sm resize-none border-0 focus:ring-0 focus:outline-none rounded-none"
          placeholder={`# Welcome to Mark2HTML

Type your Markdown here...

## Features
- **Real-time preview**
- *Live conversion*
- Code blocks supported
- And much more!

\`\`\`javascript
console.log('Hello, World!');
\`\`\`

### Important
Start typing to see the magic happen!`}
          data-testid="textarea-markdown-input"
        />
      </div>
    </Card>
  );
}
