/**
 * Types
 */
export type ContentArticleResponse = {
  selectSlug: string;
};

export type AuthorInfo = {
  name: string;
  avatar?: string;
  url?: string;
};

export type PublisherInfo = {
  name: string;
  logo?: string;
};
export type BaseContent = {
  id: number;
  type: "BlogPosting" | "Article" | "Product" | "Video" | "News";
  slug: string;

  title: string;
  description: string;
  content: string;

  /** Metadata */
  author: AuthorInfo;
  publisher?: PublisherInfo;

  /** Dates (ISO strings) */
  datePublished: string;
  dateModified?: string;

  /** SEO */
  thumbnail?: string;
  tags?: string[];
  url: string; // canonical URL
};

export type ArticleContent = BaseContent & {
  type: "Article" | "BlogPosting";

  /**
   * Estimated reading time in minutes
   */
  readingTime?: number;
};

export type ProductContent = BaseContent & {
  type: "Product";

  price: number;
  priceCurrency: string;

  /** Rating from 0 → 5 */
  rating?: number;

  /** Stock availability */
  stock?: "InStock" | "OutOfStock" | "PreOrder";

  /** Brand or manufacturer */
  brand?: string;
};

export type VideoContent = BaseContent & {
  type: "Video";

  /** YouTube embed URL or MP4 link */
  videoUrl: string;

  /** ISO 8601 duration (ex: PT4H00M) */
  duration?: string;
};

export type NewsContent = BaseContent & {
  type: "News";

  /** Location of the incident or article focus */
  location?: string;

  /** News category such as business, tech, world, etc. */
  category?: string;
};

export type ContentResponse =
  | ArticleContent
  | ProductContent
  | VideoContent
  | NewsContent;
