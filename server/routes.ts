import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { markdownConversionSchema, type MarkdownConversion } from "@shared/schema";
import { marked } from "marked";
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.md', '.markdown', '.txt'];
    const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
    cb(null, allowedTypes.includes(ext));
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Convert markdown to HTML
  app.post("/api/convert", async (req, res) => {
    try {
      const validatedData: MarkdownConversion = markdownConversionSchema.parse(req.body);
      const { content, customUrl, settings = {} } = validatedData;

      // Configure marked options
      marked.setOptions({
        breaks: true,
        gfm: true,
      });

      let htmlContent = marked(content);

      // Apply CSS framework if specified
      if (settings?.cssFramework && settings.cssFramework !== "none") {
        htmlContent = wrapWithCSSFramework(htmlContent, settings.cssFramework, customUrl);
      }

      // Apply code highlighting if specified
      if (settings?.codeHighlighting && settings.codeHighlighting !== "none") {
        htmlContent = addCodeHighlighting(htmlContent, settings.codeHighlighting);
      }

      // Apply theme if specified
      if (settings?.theme && settings.theme !== "default") {
        htmlContent = applyTheme(htmlContent, settings.theme);
      }

      // If no CSS framework was applied but custom URL is provided, wrap with basic HTML structure
      if ((!settings?.cssFramework || settings.cssFramework === "none") && customUrl) {
        htmlContent = wrapWithBasicHTML(htmlContent, customUrl);
      }

      res.json({ 
        success: true, 
        html: htmlContent,
        settings 
      });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid request data" 
      });
    }
  });

  // Upload markdown file
  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ 
          success: false, 
          error: "No file uploaded" 
        });
      }

      const content = req.file.buffer.toString('utf-8');
      const filename = req.file.originalname;

      const savedFile = await storage.saveMarkdownFile({
        filename,
        content,
        htmlOutput: null,
        settings: null,
      });

      res.json({ 
        success: true, 
        file: savedFile,
        content 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Upload failed" 
      });
    }
  });

  // Get file list
  app.get("/api/files", async (req, res) => {
    try {
      const files = await storage.getMarkdownFiles();
      res.json({ 
        success: true, 
        files 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to fetch files" 
      });
    }
  });

  // Get specific file
  app.get("/api/files/:id", async (req, res) => {
    try {
      const file = await storage.getMarkdownFile(req.params.id);
      if (!file) {
        return res.status(404).json({ 
          success: false, 
          error: "File not found" 
        });
      }
      res.json({ 
        success: true, 
        file 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to fetch file" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function wrapWithCSSFramework(html: string, framework: string, customUrl?: string): string {
  const title = customUrl ? `${customUrl} - HTML` : "Converted Markdown";
  const frameworks = {
    bootstrap: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="container mt-4">
    ${html}
</body>
</html>`,
    tailwind: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="max-w-4xl mx-auto p-6">
    ${html}
</body>
</html>`
  };
  return frameworks[framework as keyof typeof frameworks] || html;
}

function wrapWithBasicHTML(html: string, customUrl: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${customUrl} - HTML</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; max-width: 65ch; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }
      h1, h2, h3 { color: #333; }
      code { background: #f5f5f5; padding: 0.1em 0.3em; border-radius: 3px; }
      pre { background: #f5f5f5; padding: 1rem; overflow-x: auto; border-radius: 5px; }
    </style>
</head>
<body>
    ${html}
</body>
</html>`;
}

function addCodeHighlighting(html: string, highlighter: string): string {
  const highlighters = {
    prism: html.replace(
      '<head>',
      `<head>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.24.1/themes/prism.min.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.24.1/components/prism-core.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.24.1/plugins/autoloader/prism-autoloader.min.js"></script>`
    ),
    highlight: html.replace(
      '<head>',
      `<head>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.3.1/styles/default.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.3.1/highlight.min.js"></script>
    <script>hljs.highlightAll();</script>`
    )
  };
  return highlighters[highlighter as keyof typeof highlighters] || html;
}

function applyTheme(html: string, theme: string): string {
  const themes = {
    github: html.replace(
      '<head>',
      `<head>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.1.0/github-markdown.min.css">
    <style>
      body { box-sizing: border-box; min-width: 200px; max-width: 980px; margin: 0 auto; padding: 45px; }
      .markdown-body { box-sizing: border-box; min-width: 200px; max-width: 980px; margin: 0 auto; padding: 45px; }
    </style>`
    ).replace('<body', '<body class="markdown-body"'),
    minimal: html.replace(
      '<head>',
      `<head>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; max-width: 65ch; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }
      h1, h2, h3 { color: #333; }
      code { background: #f5f5f5; padding: 0.1em 0.3em; border-radius: 3px; }
      pre { background: #f5f5f5; padding: 1rem; overflow-x: auto; border-radius: 5px; }
    </style>`
    )
  };
  return themes[theme as keyof typeof themes] || html;
}
