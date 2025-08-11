import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const markdownFiles = pgTable("markdown_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  content: text("content").notNull(),
  htmlOutput: text("html_output"),
  settings: jsonb("settings"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMarkdownFileSchema = createInsertSchema(markdownFiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const markdownConversionSchema = z.object({
  content: z.string(),
  customUrl: z.string().optional(),
  settings: z.object({
    cssFramework: z.enum(["none", "bootstrap", "tailwind"]).default("none"),
    codeHighlighting: z.enum(["none", "prism", "highlight"]).default("none"),
    theme: z.enum(["default", "github", "minimal"]).default("default"),
  }).optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertMarkdownFile = z.infer<typeof insertMarkdownFileSchema>;
export type MarkdownFile = typeof markdownFiles.$inferSelect;
export type MarkdownConversion = z.infer<typeof markdownConversionSchema>;
