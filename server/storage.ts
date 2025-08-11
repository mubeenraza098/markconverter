import { type User, type InsertUser, type MarkdownFile, type InsertMarkdownFile } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  saveMarkdownFile(file: InsertMarkdownFile): Promise<MarkdownFile>;
  getMarkdownFile(id: string): Promise<MarkdownFile | undefined>;
  getMarkdownFiles(): Promise<MarkdownFile[]>;
  updateMarkdownFile(id: string, updates: Partial<InsertMarkdownFile>): Promise<MarkdownFile | undefined>;
  deleteMarkdownFile(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private markdownFiles: Map<string, MarkdownFile>;

  constructor() {
    this.users = new Map();
    this.markdownFiles = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveMarkdownFile(insertFile: InsertMarkdownFile): Promise<MarkdownFile> {
    const id = randomUUID();
    const now = new Date();
    const file: MarkdownFile = {
      ...insertFile,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.markdownFiles.set(id, file);
    return file;
  }

  async getMarkdownFile(id: string): Promise<MarkdownFile | undefined> {
    return this.markdownFiles.get(id);
  }

  async getMarkdownFiles(): Promise<MarkdownFile[]> {
    return Array.from(this.markdownFiles.values());
  }

  async updateMarkdownFile(id: string, updates: Partial<InsertMarkdownFile>): Promise<MarkdownFile | undefined> {
    const existing = this.markdownFiles.get(id);
    if (!existing) return undefined;

    const updated: MarkdownFile = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.markdownFiles.set(id, updated);
    return updated;
  }

  async deleteMarkdownFile(id: string): Promise<boolean> {
    return this.markdownFiles.delete(id);
  }
}

export const storage = new MemStorage();
