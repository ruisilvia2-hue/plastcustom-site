import { getDb } from "./db";
import { blogArticles } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export async function generateBlogSitemap(): Promise<string> {
  try {
    const db = await getDb();
    if (!db) {
      throw new Error("Database not available");
    }

    // Fetch all published articles
    const articles = await db
      .select()
      .from(blogArticles)
      .where(eq(blogArticles.published, 1));

    const baseUrl = process.env.VITE_APP_URL || "https://plastcustom-6mrtzsrl.manus.space";

    // Build sitemap XML
    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    // Add homepage
    sitemap += "  <url>\n";
    sitemap += `    <loc>${baseUrl}/</loc>\n`;
    sitemap += "    <changefreq>weekly</changefreq>\n";
    sitemap += "    <priority>1.0</priority>\n";
    sitemap += "  </url>\n";

    // Add blog index
    sitemap += "  <url>\n";
    sitemap += `    <loc>${baseUrl}/blog</loc>\n`;
    sitemap += "    <changefreq>daily</changefreq>\n";
    sitemap += "    <priority>0.9</priority>\n";
    sitemap += "  </url>\n";

    // Add articles
    articles.forEach((article: typeof blogArticles.$inferSelect) => {
      sitemap += "  <url>\n";
      sitemap += `    <loc>${baseUrl}/blog/${article.slug}</loc>\n`;
      sitemap += `    <lastmod>${article.updatedAt.toISOString().split("T")[0]}</lastmod>\n`;
      sitemap += "    <changefreq>monthly</changefreq>\n";
      sitemap += "    <priority>0.8</priority>\n";
      sitemap += "  </url>\n";
    });

    sitemap += "</urlset>";

    return sitemap;
  } catch (error) {
    console.error("Error generating sitemap:", error);
    throw error;
  }
}

export async function generateBlogSitemapIndex(): Promise<string> {
  const baseUrl = process.env.VITE_APP_URL || "https://plastcustom-6mrtzsrl.manus.space";

  let sitemapIndex = '<?xml version="1.0" encoding="UTF-8"?>\n';
  sitemapIndex += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  sitemapIndex += "  <sitemap>\n";
  sitemapIndex += `    <loc>${baseUrl}/sitemap-blog.xml</loc>\n`;
  sitemapIndex += "  </sitemap>\n";
  sitemapIndex += "</sitemapindex>";

  return sitemapIndex;
}
