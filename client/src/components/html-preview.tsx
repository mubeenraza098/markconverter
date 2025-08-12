import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HtmlPreviewProps {
  html: string;
  isLoading?: boolean;
}

export function HtmlPreview({ html, isLoading }: HtmlPreviewProps) {
  return (
    <Card className="overflow-hidden flex flex-col shadow-sm border-slate-200/50 bg-white/80 backdrop-blur-sm rounded-2xl">
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 px-6 py-4 border-b border-slate-200/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-eye text-white text-sm"></i>
          </div>
          <span className="text-sm font-semibold text-slate-800">HTML Preview</span>
          {isLoading && <Skeleton className="h-4 w-4 rounded-full" />}
        </div>
        <div className="flex items-center space-x-2 text-xs font-medium text-slate-600">
          <span data-testid="text-preview-status" className="bg-white/60 px-3 py-1.5 rounded-lg">
            {html ? "✓ Ready" : "⏳ Waiting for input..."}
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
              <div className="text-center py-16 px-6" data-testid="div-empty-preview">
                <div className="w-20 h-20 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-file-code text-3xl text-slate-400"></i>
                </div>
                <h3 className="text-lg font-semibold text-slate-700 mb-2">HTML Preview</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Your converted HTML will appear here as you type Markdown in the editor. Try adding some content to get started!
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
}
