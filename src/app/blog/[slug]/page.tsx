import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatBlogDate, getBlogPost, getBlogSlugs, getReadingMinutes, getRelatedPosts, getTitleParts } from "@/data/blogPosts";
import { getServiceBySlug } from "@/data/services";
import { CompanyLinkedIn, LinkedInLink, ShareOnLinkedIn } from "@/components/Social";
import { getFounderByName, site } from "@/data/site";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, isoDate, organizationId, pageMetadata, personId } from "@/lib/seo";
import styles from "./page.module.css";

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

const getOgImage = (slug: string) => `/og/blog/${slug}.jpg`;

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const authorName = post.author.split(" · ")[0];
  const founder = getFounderByName(authorName);
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: getOgImage(post.slug),
    imageAlt: post.title,
    type: "article",
    publishedTime: isoDate(post.date),
    authors: [founder ? absoluteUrl(`/nosotros/${founder.slug}`) : authorName],
    section: post.category,
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  const authorName = post.author.split(" · ")[0];
  const founder = getFounderByName(authorName);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const relatedPosts = getRelatedPosts(post);
  const relatedServices = (post.services ?? []).map(getServiceBySlug).filter((service) => service !== undefined);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(getOgImage(post.slug)), absoluteUrl(post.heroImage)],
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.date),
    inLanguage: site.language,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    wordCount: [post.excerpt, ...(post.sections?.flatMap((section) => [section.heading, ...section.paragraphs]) ?? post.body)].join(" ").split(/\s+/).filter(Boolean).length,
    author: founder
      ? { "@type": "Person", "@id": personId(founder), name: founder.name, jobTitle: founder.jobTitle, url: absoluteUrl(`/nosotros/${founder.slug}`) }
      : { "@type": "Person", name: authorName },
    publisher: { "@id": organizationId },
    isPartOf: { "@type": "Blog", name: "Blog de NODUS", url: absoluteUrl("/blog") },
  };

  return (
    <main>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <header className={styles.header}><Link href="/" className={styles.brand} aria-label="NODUS, inicio"><Image src="/brand/logo-nodus.png" alt="NODUS Consulting" width={170} height={60} priority /></Link><nav className={styles.nav} aria-label="Navegación principal"><Link href="/">Inicio</Link><Link href="/nosotros">Quiénes somos</Link><Link href="/servicios">Servicios</Link><Link href="/#metodo">Método</Link><Link href="/blog">Blog</Link><Link className={styles.navContact} href="/#contacto">Contacto <span aria-hidden="true">↗</span></Link></nav></header>
      <section className={styles.articleHero}><div className={styles.articleHeroImage}><Image src={post.heroImage} alt="" fill priority sizes="100vw" /></div><div className={styles.articleHeroOverlay}><Link className={styles.backLink} href="/blog">← Volver al Blog</Link><div className={styles.articleHeading}><p className={styles.kicker}>NODUS CONSULTING <span>/</span> {post.category}</p><h1>{(() => { const titleParts = getTitleParts(post.title); return <><strong className={styles.titleLead}>{titleParts.lead}</strong>{titleParts.remainder && <> {titleParts.remainder}</>}</>; })()}</h1><div className={styles.meta}><span>{founder ? <Link className={styles.authorLink} href={`/nosotros/${founder.slug}`}>{post.author}</Link> : post.author}</span><span>{formatBlogDate(post.date)}</span><span>{getReadingMinutes(post)} min de lectura</span></div></div></div></section>
      <article className={styles.articleBody}><p className={styles.articleLead}>{post.excerpt}</p>{post.sections ? post.sections.map((section) => <section className={styles.articleSection} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>) : post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className={styles.tags}>{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className={styles.share}><ShareOnLinkedIn url={url} /></div>
        {founder && (
          <aside className={styles.authorBox} aria-label="Sobre el autor">
            <Image src={founder.image} alt={founder.name} width={96} height={115} />
            <div>
              <p className={styles.kicker}>Sobre el autor</p>
              <p className={styles.authorName}><Link href={`/nosotros/${founder.slug}`}>{founder.name}</Link></p>
              <p className={styles.authorRole}>{founder.jobTitle}. {founder.description}</p>
              <div className={styles.authorLinks}>
                <Link href={`/nosotros/${founder.slug}`}>Ver perfil completo <span aria-hidden="true">↗</span></Link>
                <LinkedInLink href={founder.linkedin} label={`${founder.name} en LinkedIn`} />
              </div>
            </div>
          </aside>
        )}
        {relatedServices.length > 0 && (
          <nav className={styles.relatedServices} aria-label="Servicios relacionados">
            <p className={styles.kicker}>Cómo podemos ayudarte</p>
            <ul>{relatedServices.map((service) => <li key={service.slug}><Link href={`/servicios/${service.slug}`}><strong>{service.title}</strong><span>{service.shortDescription}</span></Link></li>)}</ul>
          </nav>
        )}
      </article>
      {relatedPosts.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <p className={styles.kicker}>NODUS CONSULTING <span>/</span> BLOG</p>
          <h2 id="related-title">Seguí leyendo</h2>
          <div className={styles.relatedGrid}>
            {relatedPosts.map((related) => (
              <article key={related.slug}>
                <Link href={`/blog/${related.slug}`}>
                  <div className={styles.relatedImage}><Image src={related.heroImage} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
                  <p className={styles.relatedMeta}>{related.category} · {formatBlogDate(related.date)}</p>
                  <h3>{related.title}</h3>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className={styles.finalCta}><p className={styles.kicker}>NODUS CONSULTING <span>/</span> CONTACTO</p><h2>¿Querés conversar sobre un desafío portuario?</h2><Link href="/#contacto" className={styles.ctaLink}>Conversemos <span aria-hidden="true">↗</span></Link></section>
      <footer className={styles.footer}><Image src="/brand/logo-nodus.png" alt="NODUS Consulting" width={135} height={48} /><span>Consultoría portuaria estratégica</span><CompanyLinkedIn /><span>© {new Date().getFullYear()} NODUS</span></footer>
    </main>
  );
}
