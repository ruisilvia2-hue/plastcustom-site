import { useEffect } from "react";

interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string | null;
  ogImage?: string | null;
  ogUrl?: string;
  canonicalUrl?: string;
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
  articleSection?: string;
  schema?: Record<string, any>;
}

export function useSEO(metadata: SEOMetadata) {
  useEffect(() => {
    // Set title
    document.title = metadata.title;

    // Set meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", metadata.description);

    // Set keywords
    if (metadata.keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute("content", metadata.keywords);
    }

    // Set OG tags
    const setOGTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setOGTag("og:title", metadata.ogTitle || metadata.title);
    setOGTag("og:description", metadata.ogDescription || metadata.description);
    if (metadata.ogImage) {
      setOGTag("og:image", metadata.ogImage);
    }
    if (metadata.ogUrl) {
      setOGTag("og:url", metadata.ogUrl);
    }

    // Set canonical URL
    if (metadata.canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", metadata.canonicalUrl);
    }

    // Set article metadata
    if (metadata.publishedDate) {
      let pubDate = document.querySelector('meta[property="article:published_time"]');
      if (!pubDate) {
        pubDate = document.createElement("meta");
        pubDate.setAttribute("property", "article:published_time");
        document.head.appendChild(pubDate);
      }
      pubDate.setAttribute("content", metadata.publishedDate);
    }

    if (metadata.modifiedDate) {
      let modDate = document.querySelector('meta[property="article:modified_time"]');
      if (!modDate) {
        modDate = document.createElement("meta");
        modDate.setAttribute("property", "article:modified_time");
        document.head.appendChild(modDate);
      }
      modDate.setAttribute("content", metadata.modifiedDate);
    }

    if (metadata.articleSection) {
      let section = document.querySelector('meta[property="article:section"]');
      if (!section) {
        section = document.createElement("meta");
        section.setAttribute("property", "article:section");
        document.head.appendChild(section);
      }
      section.setAttribute("content", metadata.articleSection);
    }

    // Set Schema.org JSON-LD
    if (metadata.schema) {
      let scriptTag = document.querySelector('script[type="application/ld+json"]');
      if (!scriptTag) {
        scriptTag = document.createElement("script");
        scriptTag.setAttribute("type", "application/ld+json");
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(metadata.schema);
    }

    return () => {
      // Cleanup is optional - you might want to keep SEO tags
    };
  }, [metadata]);
}
