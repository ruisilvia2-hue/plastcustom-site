import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Set SEO metadata for blog page
  useSEO({
    title: "Blog | Plastcustom - Sacolas Plásticas Personalizadas",
    description: "Leia artigos sobre sacolas plásticas personalizadas, embalagens, marketing e sustentabilidade. Dicas e insights para seu negócio.",
    keywords: "blog, sacolas plásticas, embalagens personalizadas, marketing, sustentabilidade",
    ogTitle: "Blog Plastcustom",
    ogDescription: "Artigos sobre sacolas plásticas personalizadas e embalagens para sua empresa.",
    ogUrl: `${window.location.origin}/blog`,
    canonicalUrl: `${window.location.origin}/blog`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Plastcustom Blog",
      description: "Blog sobre sacolas plásticas personalizadas e embalagens",
      url: `${window.location.origin}/blog`,
    },
  });

  // Fetch categories
  const { data: categories = [] } = trpc.blog.categories.useQuery();

  // Fetch all articles
  const { data: allArticles = [], isLoading: articlesLoading } = trpc.blog.articles.useQuery({
    limit: 1000,
    offset: 0,
  });

  // Filter articles based on category and search
  const filteredArticles = useMemo(() => {
    let filtered = allArticles;

    if (selectedCategory) {
      filtered = filtered.filter((article) => article.categoryId === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allArticles, selectedCategory, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedArticles = filteredArticles.slice(startIndex, startIndex + itemsPerPage);

  const handleCategoryChange = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Banner */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Central de Conteúdo</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Artigos, guias e dicas para ajudar sua empresa a escolher as melhores soluções em
            sacolas plásticas personalizadas.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-12 px-6 bg-slate-900 border-b border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <Input
              type="text"
              placeholder="Buscar artigos..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full px-6 py-4 bg-slate-800 border-slate-700 text-white placeholder-slate-400 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />
            <svg
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 px-6 bg-slate-900 border-b border-slate-700">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-lg font-semibold text-white mb-6">Categorias</h3>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => handleCategoryChange(null)}
              variant={selectedCategory === null ? "default" : "outline"}
              className={`px-6 py-2 rounded-lg transition-all ${
                selectedCategory === null
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold"
                  : "border border-slate-600 text-slate-300 hover:border-cyan-400"
              }`}
            >
              Todos
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`px-6 py-2 rounded-lg transition-all ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold"
                    : "border border-slate-600 text-slate-300 hover:border-cyan-400"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          {articlesLoading ? (
            <div className="flex justify-center items-center py-20">
              <Spinner />
            </div>
          ) : paginatedArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-slate-400">Nenhum artigo encontrado.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {paginatedArticles.map((article) => {
                  const category = categories.find((c) => c.id === article.categoryId);
                  return (
                    <Link key={article.id} href={`/blog/${article.slug}`}>
                      <a className="group block h-full">
                        <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-cyan-500 transition-all duration-300 h-full flex flex-col hover:shadow-lg hover:shadow-cyan-500/20">
                          {/* Featured Image */}
                          {article.image && (
                            <div className="relative overflow-hidden h-48 bg-slate-700">
                              <img
                                src={article.image}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}

                          {/* Content */}
                          <div className="p-6 flex flex-col flex-grow">
                            {/* Category Badge */}
                            {category && (
                              <span className="inline-block bg-cyan-500/20 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full mb-3 w-fit">
                                {category.name}
                              </span>
                            )}

                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                              {article.title}
                            </h3>

                            {/* Excerpt */}
                            {article.excerpt && (
                              <p className="text-slate-400 text-sm mb-4 line-clamp-3 flex-grow">
                                {article.excerpt}
                              </p>
                            )}

                            {/* Meta Info */}
                            <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-700">
                              <span>
                                {article.publishedAt
                                  ? new Date(article.publishedAt).toLocaleDateString("pt-BR")
                                  : "Data não definida"}
                              </span>
                              {article.readingTime && (
                                <span>{article.readingTime} min de leitura</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </a>
                    </Link>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2">
                  <Button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:border-cyan-400 disabled:opacity-50"
                  >
                    ← Anterior
                  </Button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      variant={currentPage === page ? "default" : "outline"}
                      className={`px-3 py-2 ${
                        currentPage === page
                          ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold"
                          : "border-slate-600 text-slate-300 hover:border-cyan-400"
                      }`}
                    >
                      {page}
                    </Button>
                  ))}

                  <Button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:border-cyan-400 disabled:opacity-50"
                  >
                    Próximo →
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-t border-slate-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para transformar sua embalagem?
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Converse com nossos especialistas e descubra a solução ideal para sua empresa.
          </p>
          <a
            href="https://wa.me/5541985019068?text=Olá%2C%20gostaria%20de%20solicitar%20um%20orçamento%20para%20embalagens%20personalizadas."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Solicitar Orçamento Grátis
          </a>
        </div>
      </section>
    </div>
  );
}
