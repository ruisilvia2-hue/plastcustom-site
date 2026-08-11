import { eq, desc, and, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, blogArticles, blogCategories, InsertBlogArticle, InsertBlogCategory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Blog queries
export async function getBlogCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(blogCategories);
}

export async function getBlogCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogCategories).where(eq(blogCategories.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getPublishedArticles(limit: number = 10, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(blogArticles)
    .where(eq(blogArticles.published, 1))
    .orderBy(desc(blogArticles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getArticlesByCategory(categoryId: number, limit: number = 10, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(blogArticles)
    .where(and(eq(blogArticles.categoryId, categoryId), eq(blogArticles.published, 1)))
    .orderBy(desc(blogArticles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getArticleBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(blogArticles)
    .where(and(eq(blogArticles.slug, slug), eq(blogArticles.published, 1)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function searchArticles(query: string, limit: number = 10, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(blogArticles)
    .where(and(
      eq(blogArticles.published, 1),
      like(blogArticles.title, `%${query}%`)
    ))
    .orderBy(desc(blogArticles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getRelatedArticles(categoryId: number, currentArticleId: number, limit: number = 3) {
  const db = await getDb();
  if (!db) return [];
  return await db
    .select()
    .from(blogArticles)
    .where(and(
      eq(blogArticles.categoryId, categoryId),
      eq(blogArticles.published, 1)
    ))
    .orderBy(desc(blogArticles.publishedAt))
    .limit(limit);
}

export async function createBlogCategory(category: InsertBlogCategory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogCategories).values(category);
}

export async function createBlogArticle(article: InsertBlogArticle) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogArticles).values(article);
}

export async function updateBlogArticle(id: number, article: Partial<InsertBlogArticle>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogArticles).set(article).where(eq(blogArticles.id, id));
}

export async function getArticleCount() {
  const db = await getDb();
  if (!db) return 0;
  const articles = await db.select().from(blogArticles).where(eq(blogArticles.published, 1));
  return articles.length;
}
