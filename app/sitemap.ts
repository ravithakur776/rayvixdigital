import type { MetadataRoute } from "next";
import { SERVICE_CATEGORIES, SITE_CONFIG } from "@/lib/constants";
import { CASE_STUDY_PROJECTS } from "@/lib/portfolio-data";
import { INSIGHT_ARTICLES } from "@/lib/insights-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const currentDate = new Date("2026-12-28T00:00:00.000Z");

  // Core static pages
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4
    }
  ];

  // Dynamic Service pages
  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map((serv) => ({
    url: `${baseUrl}/services/${serv.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8
  }));

  // Dynamic Portfolio mini case studies
  const portfolioRoutes: MetadataRoute.Sitemap = CASE_STUDY_PROJECTS.map((study) => ({
    url: `${baseUrl}/portfolio/${study.caseStudy.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.85
  }));

  // Dynamic Local Business Guides
  const insightRoutes: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.publishedDate),
    changeFrequency: "monthly",
    priority: 0.8
  }));

  return [...coreRoutes, ...serviceRoutes, ...portfolioRoutes, ...insightRoutes];
}
