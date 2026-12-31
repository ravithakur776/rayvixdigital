import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { INSIGHT_ARTICLES, type InsightArticle } from "@/lib/insights-data";
import { SITE_CONFIG } from "@/lib/constants";
import { ReadingProgressBar } from "@/components/motion/ReadingProgressBar";
import styles from "./article.module.css";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({
  params
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Guide Not Found"
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: `${article.title} | Rayvix Digital`,
      description: article.excerpt,
      url: `${SITE_CONFIG.url}/insights/${article.slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "article",
      publishedTime: article.publishedDate,
      authors: [article.author.name],
      images: [
        {
          url: `${SITE_CONFIG.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: SITE_CONFIG.name
        }
      ]
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/insights/${article.slug}`,
    }
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Related articles (up to 2 articles excluding current)
  const relatedArticles = INSIGHT_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_CONFIG.url}/insights` },
          { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_CONFIG.url}/insights/${article.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        author: {
          "@type": "Person",
          name: article.author.name,
          jobTitle: article.author.role,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        datePublished: article.publishedDate,
        articleSection: article.category,
        keywords: article.tags.join(", "),
      },
    ],
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Gold reading progress bar */}
      <ReadingProgressBar />

      {/* Schema.org Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ────────────────────────────────────────────────────────────
          1. ARTICLE HEADER
          ──────────────────────────────────────────────────────────── */}
      <header className={styles.articleHeader} aria-label="Guide Overview">
        <div className={styles.headerGlow} aria-hidden="true" />
        <div className={styles.container}>
          <div className={styles.articleHeroGrid}>
            <div>
              {/* Breadcrumb Navigation */}
              <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
                <Link href="/" className={styles.breadcrumbLink}>
                  Home
                </Link>
                <span className={styles.breadcrumbSeparator} aria-hidden="true">
                  /
                </span>
                <Link href="/insights" className={styles.breadcrumbLink}>
                  Guides
                </Link>
                <span className={styles.breadcrumbSeparator} aria-hidden="true">
                  /
                </span>
                <span className={styles.breadcrumbCurrent} aria-current="page">
                  {article.title}
                </span>
              </nav>

              <div className={styles.headerMeta}>
                <span className={styles.categoryBadge}>{article.category}</span>
                <span className={styles.readTime}>{article.readTime}</span>
                <span style={{ color: "var(--dm-border-gold)" }}>•</span>
                <span className={styles.readTime}>{article.publishedDate}</span>
              </div>

              <h1 className={styles.title}>{article.title}</h1>
              <p className={styles.subtitle}>{article.subtitle}</p>

              <div className={styles.authorStrip}>
                <div className={styles.authorAvatar}>
                  <Image
                    src="/images/ravi-thakur-avatar-v2.jpg"
                    alt="Ravi Thakur, Founder of Rayvix Digital, Mathura"
                    width={44}
                    height={44}
                    priority
                    sizes="44px"
                    className={styles.avatarImg}
                  />
                </div>
                <div className={styles.authorDetails}>
                  <span className={styles.authorName}>By {article.author.name}</span>
                  <span className={styles.authorRole}>
                    {article.author.role} · {article.publishedDate}
                  </span>
                </div>
              </div>
            </div>

            <aside className={styles.heroSummaryCard} aria-label="Sections in this guide">
              <p className={styles.summaryLabel}>In This Guide</p>
              <ul className={styles.summaryList}>
                {article.sections.map((sec) => (
                  <li key={sec.heading}>{sec.heading}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </header>

      {/* ────────────────────────────────────────────────────────────
          2. ARTICLE BODY CONTENT
          ──────────────────────────────────────────────────────────── */}
      <main className={styles.contentSection} aria-label="Guide Body">
        <div className={styles.container}>
          <div className={styles.readingContainer}>
            {/* Key Takeaways Box */}
            <aside className={styles.takeawaysBox} aria-label="Quick Takeaways">
              <h2 className={styles.takeawaysHeading}>Quick Takeaways</h2>
              <ul className={styles.takeawaysList}>
                {article.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className={styles.takeawayItem}>
                    <span className={styles.takeawayCheck} aria-hidden="true">
                      ✓
                    </span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Structured Sections */}
            <article className={styles.articleBody}>
              {article.sections.map((section, sIdx) => (
                <section key={sIdx} className={styles.sectionBlock}>
                  <h2 className={styles.sectionHeading}>{section.heading}</h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={styles.paragraph}>
                      {p}
                    </p>
                  ))}

                  {/* Optional Pull Quote */}
                  {section.pullQuote && (
                    <aside className={styles.pullQuote}>
                      <blockquote className={styles.pullQuoteText}>
                        “{section.pullQuote}”
                      </blockquote>
                    </aside>
                  )}

                  {/* Optional Code Snippet */}
                  {section.codeSnippet && (
                    <div className={styles.codeBlockWrap}>
                      <div className={styles.codeHeader}>
                        <span>{section.codeSnippet.language}</span>
                        <span>Code Example</span>
                      </div>
                      <pre className={styles.codeContent}>
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                      <div className={styles.codeCaption}>
                        {section.codeSnippet.caption}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </article>

            {/* Tags Strip */}
            <div className={styles.tagsSection}>
              <span className={styles.tagsLabel}>Filed Under:</span>
              {article.tags.map((tag, tIdx) => (
                <span key={tIdx} className={styles.tagPill}>
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Bio Card */}
            <aside className={styles.authorBioCard} aria-label="Author Profile">
              <div className={styles.bioAvatar}>
                <Image
                  src="/images/ravi-thakur-avatar-v2.jpg"
                  alt="Ravi Thakur, Founder of Rayvix Digital, Mathura"
                  width={56}
                  height={56}
                  priority
                  sizes="56px"
                  className={styles.avatarImg}
                />
              </div>
              <div>
                <h3 className={styles.bioName}>Ravi Thakur, Founder of Rayvix Digital, Mathura</h3>
                <p className={styles.bioDesc}>
                  Helping clinics, coaching institutes and local businesses
                  across Mathura, Agra and Noida get found on Google and turn
                  visits into calls.
                </p>
                <Link href="/about" className={styles.bioLink}>
                  About Ravi &amp; Rayvix Digital →
                </Link>
              </div>
            </aside>

            {/* Studio Consultation Callout */}
            <div
              style={{
                marginTop: "var(--space-10)",
                padding: "var(--space-8)",
                backgroundColor: "var(--dm-surface)",
                border: "1px solid var(--dm-border)",
                borderRadius: "var(--radius-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "var(--dm-gold)",
                    fontWeight: 600,
                    display: "block",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  Free Presence Check
                </span>
                <h3
                  style={{
                    fontFamily: "var(--dm-font-display)",
                    fontSize: "var(--text-xl)",
                    color: "var(--dm-text-primary)",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  Want these fixes applied to your own website?
                </h3>
                <p
                  style={{
                    fontSize: "var(--text-sm)",
                    color: "var(--dm-text-body)",
                    lineHeight: "var(--leading-relaxed)",
                    margin: 0,
                  }}
                >
                  Send your business name on WhatsApp and get three honest suggestions for your site or Google profile.
                </p>
              </div>
              <div>
                <Link
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    backgroundColor: "var(--dm-gold)",
                    color: "var(--dm-bg)",
                    padding: "var(--space-3) var(--space-5)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "var(--text-sm)",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Get My Free Check
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ────────────────────────────────────────────────────────────
          3. RELATED ESSAYS & STUDIO CTA
          ──────────────────────────────────────────────────────────── */}
      <section className={styles.relatedSection} aria-label="Related Guides">
        <div className={styles.container}>
          <div className={styles.readingContainer}>
            <div className={styles.relatedHeader}>
              <h2 className={styles.relatedTitle}>More Guides</h2>
              <Link href="/insights" className={styles.relatedAllLink}>
                View All Guides →
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedArticles.map((rel: InsightArticle) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  style={{
                    backgroundColor: "var(--dm-surface)",
                    border: "1px solid var(--dm-border)",
                    borderRadius: "var(--radius-sm)",
                    padding: "var(--space-6)",
                    textDecoration: "none",
                    color: "inherit",
                    display: "flex",
                    flexDirection: "column"
                  }}
                >
                  <span
                    style={{
                      fontSize: "var(--text-xs)",
                      letterSpacing: "var(--tracking-wider)",
                      textTransform: "uppercase",
                      color: "var(--dm-gold)",
                      fontWeight: "var(--font-semibold)",
                      marginBottom: "var(--space-2)"
                    }}
                  >
                    {rel.category}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--dm-font-display)",
                      fontSize: "var(--text-lg)",
                      color: "var(--dm-text-primary)",
                      lineHeight: "var(--leading-snug)",
                      marginBottom: "var(--space-3)"
                    }}
                  >
                    {rel.title}
                  </h3>
                  <span
                    style={{
                      fontSize: "var(--text-xs)",
                      color: "var(--dm-gold)",
                      fontWeight: "var(--font-medium)",
                      marginTop: "auto"
                    }}
                  >
                    Read guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
