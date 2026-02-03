import { z } from "zod";

export const newsArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  excerpt: z.string(),
  content: z.string(),
  imageUrl: z.string().optional(),
  publishedAt: z.string(),
  isPublished: z.boolean(),
});

export const insertNewsArticleSchema = newsArticleSchema.omit({ id: true });

export type NewsArticle = z.infer<typeof newsArticleSchema>;
export type InsertNewsArticle = z.infer<typeof insertNewsArticleSchema>;

export const users = {
  id: "",
  username: "",
  password: "",
};

export type User = typeof users;
export type InsertUser = Omit<User, "id">;
