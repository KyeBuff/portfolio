import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts are included in dev only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return (b.data.pubDate?.getTime() ?? 0) - (a.data.pubDate?.getTime() ?? 0);
  });
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** "12 March 2027 · 6 min read", with placeholders while a post is still a draft. */
export function postMeta(post: Post): string {
  const date = post.data.pubDate ? dateFormat.format(post.data.pubDate) : '[DATE]';
  const minutes = post.data.readingMinutes ? `${post.data.readingMinutes} min read` : '[N] min read';
  return `${date} · ${minutes}`;
}
