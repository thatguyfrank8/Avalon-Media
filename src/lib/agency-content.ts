export type WorkSample = {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
};

export type Post = {
  title: string;
  slug: string;
  date: string;
  category: string;
  excerpt: string;
  body: string;
};

export const workSamples: WorkSample[] = [
  // Add a work sample here with title, category, description, image and link.
];

export const posts: Post[] = [
  // Add a post here with title, slug, date, category, excerpt and body.
];
