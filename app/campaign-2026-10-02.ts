// October 2 combined release; UTC is the site's configured publication timezone.
const image = '/philippines-team.jpg';

type Section = { title: string; body: string };
type Source = { name: string; url: string; note: string };
type Article = {
  slug: string; title: string; excerpt: string; minutes: number; image: string;
  citations: string[]; keyTakeaways: string[]; sections: Section[];
  internalLinks: { label: string; href: string; note: string }[];
  banners: { label: string; title: string; body: string; href: string; linkText: string }[];
  sources: Source[];
};

const contact = (title: string) => [{ label: 'Workflow planning', title, body: 'Scope the queue, permissions, review owner, and pilot evidence before assigning the role.', href: '/contact-us', linkText: 'Contact us' }];

const articles: Article[] = [

];

export const october2BlogPosts = articles.map(({ slug, title, excerpt, minutes, image, citations }) => ({ slug, title, excerpt, minutes, image, citations, published: '2026-10-02' }));
export const october2BlogDetails = Object.fromEntries(articles.map(({ slug, keyTakeaways, sections, internalLinks, banners, sources }) => [slug, { keyTakeaways, sections, internalLinks, banners, sources }])) as Record<string, Omit<Article, 'slug' | 'title' | 'excerpt' | 'minutes' | 'image' | 'citations'>>;
