import { marked } from "marked";

export const config = {
  api: {
    bodyParser: true, // JSON parsing allow
  },
};

export default function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ success: false, error: "Method not allowed" });
  }

  try {
    const { content } = req.body;
    if (!content) {
      return res
        .status(400)
        .json({ success: false, error: "No content provided" });
    }

    const html = marked(content);

    return res.status(200).json({ success: true, html });
  } catch (err: any) {
    return res
      .status(500)
      .json({ success: false, error: err.message || "Conversion failed" });
  }
}
