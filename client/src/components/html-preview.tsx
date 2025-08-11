import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HtmlPreviewProps {
  html: string;
  isLoading?: boolean;
}

export function HtmlPreview({ html, isLoading }: HtmlPreviewProps) {
  return (
    <Card className="overflow-hidden flex flex-col shadow-material">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <i className="fas fa-code text-text-secondary"></i>
          <span className="text-sm font-medium text-text-primary">HTML Preview</span>
          {isLoading && <Skeleton className="h-4 w-4 rounded-full" />}
        </div>
        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <span data-testid="text-preview-status">
            {html ? "Ready" : "Waiting for input..."}
          </span>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <ScrollArea className="h-full w-full">
          <div className="p-4">
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : html ? (
              <div 
                className="prose prose-sm max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: html }}
                data-testid="div-html-preview"
              />
            ) : (
              <div className="text-center text-text-secondary py-12" data-testid="div-empty-preview">
                <i className="fas fa-file-code text-4xl mb-4 text-gray-300"></i>
                <p className="text-lg">Your HTML preview will appear here</p>
                <p className="text-sm">Start typing Markdown to see the conversion</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
}
