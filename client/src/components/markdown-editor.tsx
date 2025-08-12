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
    <Card className="overflow-hidden flex flex-col shadow-sm border-slate-200/50 bg-white/80 backdrop-blur-sm rounded-2xl">
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
            <i className="fab fa-markdown text-white text-sm"></i>
          </div>
          <span className="text-sm font-semibold text-slate-800">Markdown Editor</span>
          {isLoading && <Skeleton className="h-4 w-4 rounded-full" />}
        </div>
        <div className="flex items-center space-x-3 text-xs font-medium text-slate-600">
          <span data-testid="text-line-count" className="bg-slate-200/50 px-2 py-1 rounded-lg">{stats.lines} lines</span>
          <span data-testid="text-word-count" className="bg-slate-200/50 px-2 py-1 rounded-lg">{stats.words} words</span>
          <span data-testid="text-char-count" className="bg-slate-200/50 px-2 py-1 rounded-lg">{stats.chars} chars</span>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <Textarea
          value={value}
          onChange={handleChange}
          className="w-full h-full font-mono text-sm resize-none border-0 focus:ring-0 focus:outline-none rounded-none bg-transparent"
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
