import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HtmlPreviewProps {
  html: string;
  isLoading?: boolean;
}

export function HtmlPreview({ html, isLoading }: HtmlPreviewProps) {
  return (
    <Card className="overflow-hidden flex flex-col border-gray-200 bg-white">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <i className="fas fa-eye text-gray-500"></i>
          <span className="text-sm font-medium text-gray-900">Preview</span>
          {isLoading && <Skeleton className="h-4 w-4 rounded-full" />}
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        {/* ✅ Render converted HTML here */}
        {html ? (
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <p className="text-gray-400 text-sm">No content to preview</p>
        )}
      </ScrollArea>
    </Card>
  );
}
