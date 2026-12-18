import type { ReactNode } from "react";
import { JsonLd } from "./components";

export type OwnerSection = {
  title: string;
  paragraphs?: readonly string[];
  subsections?: readonly { title: string; paragraphs: readonly string[] }[];
  showComparisonTable?: boolean;
};

export type OwnerBannerData = {
  label: string;
  title: string;
  body: string;
  href: string;
  linkText: string;
};

export type OwnerArticleDetail = {
  ownerLayout: boolean;
  keyTakeaways: readonly string[];
  sections: readonly OwnerSection[];
  comparisonRows?: readonly (readonly [string, string, string])[];
  tableHeaders?: readonly [string, string, string];
  bannerAfter?: readonly number[];
  banners?: readonly OwnerBannerData[];
  references?: readonly { name: string; url: string }[];
};

type OwnerPost = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  published?: string;
  image?: string;
};

const headingId = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const tocHref = (id: string) =>
  `#${id.replace(
    /(^|-)(book|contact|consult)/gi,
    (_match: string, separator: string, word: string) => {
      const first = `%${word.charCodeAt(0).toString(16).padStart(2, "0")}`;
      return `${separator}${first}${word.slice(1)}`;
    },
  )}`;

function renderInline(text: string, keyBase: string): ReactNode[] {
  const parts = text
    .split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)
    .filter(Boolean);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const newTab =
        /^https?:\/\//.test(href) &&
        !href.startsWith("https://offshoreadvantages.com");
      return (
        <a
          key={`${keyBase}-link-${index}`}
          href={href}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return <strong key={`${keyBase}-bold-${index}`}>{bold[1]}</strong>;
    }
    return part;
  });
}

function OwnerBanner({ banner }: { banner: OwnerBannerData }) {
  return (
    <aside
      className="owner-sheet-banner"
      data-article-banner
      data-owner-banner
      aria-label={banner.label}
    >
      <div className="article-banner-panel owner-banner-panel">
        <div className="owner-banner-copy">
          <p className="owner-banner-eyebrow">{banner.label}</p>
          <h2>{banner.title}</h2>
          <p className="owner-banner-body">{banner.body}</p>
        </div>
        <a
          className="owner-sheet-banner-button owner-banner-button"
          data-banner-cta
          href={banner.href}
        >
          {banner.linkText}
        </a>
      </div>
    </aside>
  );
}

export function OwnerArticle({
  post,
  detail,
  heroImage,
  publishedLabel,
  schema,
}: {
  post: OwnerPost;
  detail: OwnerArticleDetail;
  heroImage: { src: string; alt: string };
  publishedLabel?: string;
  schema: unknown;
}) {
  const headers = detail.tableHeaders ?? ["Area", "Option A", "Option B"];
  const tocItems = [
    { id: "key-takeaways-title", label: "Key takeaways" },
    ...detail.sections.flatMap((section) => [
      { id: headingId(section.title), label: section.title },
      ...(section.subsections ?? []).map((sub) => ({
        id: headingId(sub.title),
        label: sub.title,
      })),
    ]),
  ];
  const bannerAfter = detail.bannerAfter ?? [];

  return (
    <main id="main-content" className="owner-article-main-wrap">
      <JsonLd data={schema} />
      <div className="owner-article-container">
        <article className="owner-article-page">
          <header className="owner-split-hero">
            <div className="owner-hero-copy">
              <p className="eyebrow">Offshore Advantages guide</p>
              <h1>{post.title}</h1>
              <p className="lead">{post.excerpt}</p>
              <p className="owner-hero-meta">
                {publishedLabel ? (
                  <>
                    <span>
                      Published{" "}
                      <time dateTime={post.published}>{publishedLabel}</time>
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                ) : null}
                <span>{post.minutes} min read</span>
              </p>
            </div>
            <figure className="owner-hero-media">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={1200}
                height={630}
                loading="eager"
                fetchPriority="high"
              />
            </figure>
          </header>

          <div className="owner-article-layout">
            <div className="owner-article-body" data-owner-body data-article-body>
              <details className="owner-mobile-toc">
                <summary>Contents</summary>
                <nav aria-label="Table of contents mobile">
                  <ol>
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a href={tocHref(item.id)}>{item.label}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>

              <section
                className="owner-takeaways"
                id="key-takeaways"
                aria-labelledby="key-takeaways-title"
              >
                <h2 id="key-takeaways-title">Key takeaways</h2>
                <ul>
                  {detail.keyTakeaways.map((item, index) => (
                    <li key={item}>
                      {renderInline(item, `takeaway-${index}`)}
                    </li>
                  ))}
                </ul>
              </section>

              {bannerAfter.includes(-1) && detail.banners?.[0] ? (
                <OwnerBanner banner={detail.banners[0]} />
              ) : null}

              {detail.sections.map((section, index) => {
                const slot = bannerAfter.indexOf(index);
                const sectionId = headingId(section.title);
                return (
                  <div key={section.title} className="owner-section-block">
                    <section className="owner-section">
                      <h2 id={sectionId}>{section.title}</h2>
                      {(section.paragraphs ?? []).map((paragraph, pIndex) => (
                        <p key={pIndex}>
                          {renderInline(
                            paragraph,
                            `${section.title}-${pIndex}`,
                          )}
                        </p>
                      ))}
                      {section.showComparisonTable &&
                      detail.comparisonRows?.length ? (
                        <>
                          <div
                            className="owner-table-wrap"
                            role="region"
                            aria-label="Outsourcing and offshoring comparison"
                            tabIndex={0}
                          >
                            <table>
                              <thead>
                                <tr>
                                  {headers.map((header) => (
                                    <th key={header} scope="col">
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {detail.comparisonRows.map(([a, b, c]) => (
                                  <tr key={a}>
                                    <th scope="row">{a}</th>
                                    <td>{b}</td>
                                    <td>{c}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p className="owner-table-cue">
                            On a small screen, swipe the table to see every
                            column.
                          </p>
                        </>
                      ) : null}
                      {(section.subsections ?? []).map((sub) => (
                        <div key={sub.title} className="owner-subsection">
                          <h3 id={headingId(sub.title)}>{sub.title}</h3>
                          {sub.paragraphs.map((paragraph, pIndex) => (
                            <p key={pIndex}>
                              {renderInline(
                                paragraph,
                                `${sub.title}-${pIndex}`,
                              )}
                            </p>
                          ))}
                        </div>
                      ))}
                    </section>
                    {slot >= 0 && detail.banners?.[slot] ? (
                      <OwnerBanner banner={detail.banners[slot]} />
                    ) : null}
                  </div>
                );
              })}

              {detail.banners?.[2] ? (
                <OwnerBanner banner={detail.banners[2]} />
              ) : null}

              {detail.references?.length ? (
                <section
                  className="owner-references"
                  id="references"
                  aria-labelledby="references-title"
                >
                  <h2 id="references-title">References</h2>
                  <ul>
                    {detail.references.map((ref) => (
                      <li key={ref.url}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {ref.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <aside
              className="owner-article-sidebar"
              aria-label="Article contents and consultation"
            >
              <div className="owner-sidebar-inner">
                <section
                  className="owner-consult-card"
                  aria-label="Consultation"
                >
                  <p className="owner-consult-eyebrow">Talk it through</p>
                  <h2>Plan a Philippines role</h2>
                  <p>
                    Bring the tasks, tools, schedule, and approval limits.
                  </p>
                  <a className="owner-sidebar-cta" href="/contact-us">
                    Book a consultation
                  </a>
                </section>
                <nav
                  className="owner-toc-card"
                  aria-labelledby="owner-toc-title"
                >
                  <h2 id="owner-toc-title">On this page</h2>
                  <ol>
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a href={tocHref(item.id)}>{item.label}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </main>
  );
}
