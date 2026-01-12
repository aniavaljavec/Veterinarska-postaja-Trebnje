import { type NewsArticle, type InsertNewsArticle, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllNews(): Promise<NewsArticle[]>;
  getNewsById(id: string): Promise<NewsArticle | undefined>;
  createNews(article: InsertNewsArticle): Promise<NewsArticle>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private news: Map<string, NewsArticle>;

  constructor() {
    this.users = new Map();
    this.news = new Map();
    this.seedNews();
  }

  private seedNews() {
    const sampleNews: NewsArticle[] = [
      {
        id: "1",
        title: "Obvezno cepljenje goveda in drobnice proti modrikastemu jeziku",
        excerpt: "V letu 2026 je uvedeno obvezno cepljenje goveda in drobnice proti modrikastemu jeziku (BTV). Cepljenje je predpisano proti serotipom BTV 3, 4 in 8.",
        content: "Obveščamo vas, da je v Republiki Sloveniji v letu 2026 uvedeno obvezno cepljenje goveda in drobnice proti modrikastemu jeziku (BTV). Cepljenje je predpisano proti serotipom BTV 3, 4 in 8, ki se pojavljajo v Sloveniji in sosednjih državah. Vse živali morajo biti cepljene najpozneje do 24. aprila 2026.",
        publishedAt: new Date().toISOString(),
        isPublished: true,
      },
      {
        id: "2",
        title: "Spremenjen delovni čas v času praznikov",
        excerpt: "Obveščamo vas o spremenjenem delovnem času v času božično-novoletnih praznikov. Dežurni veterinar je na voljo 24 ur na dan.",
        content: "V času božično-novoletnih praznikov bo naša ambulanta delovala po spremenjenem urniku. Dežurni veterinar je na voljo 24 ur na dan za nujne primere. Za več informacij nas pokličite na telefonsko številko 041 627 728.",
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        isPublished: true,
      },
    ];

    sampleNews.forEach((article) => {
      this.news.set(article.id, article);
    });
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

  async getAllNews(): Promise<NewsArticle[]> {
    return Array.from(this.news.values())
      .filter((article) => article.isPublished)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  async getNewsById(id: string): Promise<NewsArticle | undefined> {
    return this.news.get(id);
  }

  async createNews(insertArticle: InsertNewsArticle): Promise<NewsArticle> {
    const id = randomUUID();
    const article: NewsArticle = { ...insertArticle, id };
    this.news.set(id, article);
    return article;
  }
}

export const storage = new MemStorage();
