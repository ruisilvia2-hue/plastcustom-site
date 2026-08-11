import { useState, useMemo, useEffect } from "react";
import { useParams, useLocation, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Streamdown } from "streamdown";
import { useSEO } from "@/hooks/useSEO";

interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);

  // Fetch article by slug
  const { data: article, isLoading: articleLoading } = trpc.blog.articleBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  // Fetch related articles
  const { data: relatedArticles = [] } = trpc.blog.relatedArticles.useQuery(
    {
      categoryId: article?.categoryId || 0,
      currentArticleId: article?.id || 0,
      limit: 3,
    },
    { enabled: !!article }
  );

  // Generate table of contents from markdown headings
  useEffect(() => {
    if (!article?.content) return;

    const headings = article.content.match(/^#{1,3} .+$/gm) || [];
    const toc: TableOfContentsItem[] = headings.map((heading, index) => {
      const level = heading.match(/^#+/)?.[0].length || 1;
      const title = heading.replace(/^#+\s/, "");
      const id = `heading-${index}`;
      return { id, title, level };
    });

    setTableOfContents(toc);
  }, [article?.content]);

  // Set SEO metadata
  useSEO(
    article
      ? {
          title: `${article.title} | Plastcustom Blog`,
          description: article.excerpt || article.metaDescription || "Leia este artigo no blog da Plastcustom sobre sacolas plásticas personalizadas.",
          keywords: article.metaKeywords || "sacolas plásticas, embalagens personalizadas, blog",
          ogTitle: article.metaTitle || article.title,
          ogDescription: article.excerpt || article.metaDescription,
          ogImage: article.image || article.ogImage,
          ogUrl: `${window.location.origin}/blog/${article.slug}`,
          canonicalUrl: `${window.location.origin}/blog/${article.slug}`,
          publishedDate: article.publishedAt?.toISOString(),
          modifiedDate: article.updatedAt?.toISOString(),
          articleSection: "Blog",
          schema: {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt || article.metaDescription,
            image: article.image || article.ogImage,
            datePublished: article.publishedAt?.toISOString(),
            dateModified: article.updatedAt?.toISOString(),
            author: {
              "@type": "Organization",
              name: "Plastcustom",
              url: "https://plastcustom.com.br",
            },
            publisher: {
              "@type": "Organization",
              name: "Plastcustom",
              logo: {
                "@type": "ImageObject",
                url: "https://plastcustom.com.br/logo.png",
              },
            },
          },
        }
      : {
          title: "Carregando... | Plastcustom Blog",
          description: "Carregando artigo...",
        }
  );

  // Intersection Observer for active heading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    document.querySelectorAll("[data-toc-heading]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article?.content]);

  if (articleLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <Spinner />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Artigo não encontrado</h1>
          <p className="text-slate-400 mb-8">O artigo que você procura não existe ou foi removido.</p>
          <Link href="/blog">
            <a className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              Voltar para o Blog
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Breadcrumb */}
      <div className="py-6 px-6 bg-slate-900 border-b border-slate-700">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-slate-400">
          <Link href="/">
            <a className="hover:text-cyan-400 transition-colors">Home</a>
          </Link>
          <span>/</span>
          <Link href="/blog">
            <a className="hover:text-cyan-400 transition-colors">Blog</a>
          </Link>
          <span>/</span>
          <span className="text-white">{article.title}</span>
        </div>
      </div>

      <div className="py-12 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Image */}
            {article.image && (
              <div className="mb-8 rounded-lg overflow-hidden border border-slate-700">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-96 object-cover"
                />
              </div>
            )}

            {/* Article Header */}
            <div className="mb-8">
              {/* Category Badge - Placeholder */}
              <span className="inline-block bg-cyan-500/20 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                Artigo
              </span>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{article.title}</h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-slate-400 border-b border-slate-700 pb-6">
                <span className="flex items-center gap-2">
                  📅 {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("pt-BR") : "Data não definida"}
                </span>
                {article.readingTime && (
                  <span className="flex items-center gap-2">
                    ⏱️ {article.readingTime} min de leitura
                  </span>
                )}

              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-invert max-w-none mb-12">
              <Streamdown>{article.content || ""}</Streamdown>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg p-8 mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">Pronto para começar?</h3>
              <p className="text-slate-300 mb-6">
                Converse com nossos especialistas e descubra a solução ideal para sua empresa.
              </p>
              <a
                href="https://wa.me/5541985019068?text=Olá%2C%20gostaria%20de%20solicitar%20um%20orçamento%20para%20embalagens%20personalizadas."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Solicitar Orçamento Grátis
              </a>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="border-t border-slate-700 pt-12">
                <h2 className="text-3xl font-bold text-white mb-8">Artigos Relacionados</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((relArticle) => (
                    <Link key={relArticle.id} href={`/blog/${relArticle.slug}`}>
                      <a className="group block h-full">
                        <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-cyan-500 transition-all duration-300 h-full flex flex-col hover:shadow-lg hover:shadow-cyan-500/20">
                          {relArticle.image && (
                            <div className="relative overflow-hidden h-40 bg-slate-700">
                              <img
                                src={relArticle.image}
                                alt={relArticle.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                              {relArticle.title}
                            </h3>
                            <p className="text-slate-400 text-sm line-clamp-2 flex-grow">
                              {relArticle.excerpt}
                            </p>
                            <div className="text-xs text-slate-500 pt-3 border-t border-slate-700 mt-3">
                              {relArticle.publishedAt
                                ? new Date(relArticle.publishedAt).toLocaleDateString("pt-BR")
                                : "Data não definida"}
                            </div>
                          </div>
                        </div>
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Table of Contents */}
          {tableOfContents.length > 0 && (
            <div className="lg:col-span-1">
              <div className="sticky top-6 bg-slate-800 rounded-lg border border-slate-700 p-6">
                <h3 className="text-lg font-bold text-white mb-4">Índice</h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm py-2 px-3 rounded-lg transition-all ${
                        activeHeading === item.id
                          ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                          : "text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50"
                      }`}
                      style={{ paddingLeft: `${(item.level - 1) * 12 + 12}px` }}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Back to Blog CTA */}
      <div className="py-12 px-6 bg-slate-900 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <Link href="/blog">
            <a className="inline-block px-6 py-3 border border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400 rounded-lg transition-all">
              ← Voltar para o Blog
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
