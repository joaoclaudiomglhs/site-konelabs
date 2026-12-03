import type { MetadataRoute } from "next";
import { projetos, servicos } from "@/content/site";
import { posts } from "@/content/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...["/servicos", "/projetos", "/blog", "/sobre", "/contato", "/ferramentas", "/ferramentas/seo-geo", "/ferramentas/serp"].map((caminho) => ({
      url: `${siteUrl}${caminho}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...servicos.map((s) => ({
      url: `${siteUrl}/servicos/${s.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...projetos.map((p) => ({
      url: `${siteUrl}/projetos/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: p.atualizadoEm,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
