import {
  ContentArticleResponse,
  ContentResponse,
} from "../types/content.types";
import { CONTENT_RAW } from "./content.raw";

/**
 *
 * @param selectSlug string
 * @returns arr
 */
export async function contentArticleResponse({
  selectSlug,
}: ContentArticleResponse): Promise<ContentResponse[]> {
  /**
   * contents payload
   */
  const contents = [
    {
      id: 1,
      type: "BlogPosting",
      slug: "8-seo-courses-that-teach-you-seo",
      title: "8 SEO Courses That Actually Teach You SEO (Free + Paid)",
      description:
        "A curated list of SEO courses that truly help beginners and intermediate learners grow their SEO skills.",
      content: CONTENT_RAW[0], // FROM TIPTAP/WYSIWYG
      author: {
        name: "Ankit Vora",
        avatar:
          "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        url: "",
      },
      publisher: {
        name: "Alief Media",
        logo: "https://example.com/logo.png",
      },
      datePublished: "2023-12-13",
      dateModified: "2023-12-13",
      readingTime: 8,
      tags: ["SEO", "Digital Marketing", "Course"],
      thumbnail:
        "https://images.unsplash.com/photo-1674027001834-719c347d1eca?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url: "https://yourwebsite.com/blog/8-seo-courses-that-teach-you-seo",
    },

    {
      id: 2,
      type: "Product",
      slug: "keychron-k6-pro-review",
      title: "Review Keychron K6 Pro — Keyboard Mechanical Premium 2025",
      description:
        "Detailed review of the Keychron K6 Pro with specs, pros & cons, and price comparison.",
      content: CONTENT_RAW[1], // FROM WYSIWYG
      author: {
        name: "Alief Khairul Fadzli",
        avatar:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        url: "https://example.com/authors/alief",
      },
      publisher: {
        name: "Alief Media",
        logo: "https://example.com/logo.png",
      },
      datePublished: "2025-01-12",
      dateModified: "2025-01-12",

      /* --- PRODUCT SPECIAL METADATA ---- */
      price: 1299000,
      priceCurrency: "IDR",
      rating: 4.6,
      stock: "InStock",
      brand: "Keychron",

      tags: ["Keyboard", "Mechanical Keyboard", "Review"],
      thumbnail:
        "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url: "https://yourwebsite.com/product/keychron-k6-pro-review",
    },

    {
      id: 3,
      type: "Video",
      slug: "reactjs-full-course-video",
      title: "Full ReactJS Tutorial 2025 — 4 Jam Belajar Sampai Bisa",
      description:
        "A complete ReactJS video course for beginners, covering JSX, components, hooks, and project building.",
      content: CONTENT_RAW[2], // text explanation around the video

      author: {
        name: "John Dev",
        avatar:
          "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        url: "https://example.com/authors/john-dev",
      },
      publisher: {
        name: "DevTube Academy",
        logo: "https://example.com/devtube-logo.png",
      },

      datePublished: "2025-03-01",
      dateModified: "2025-03-01",

      /* --- VIDEO SPECIAL METADATA ---- */
      videoUrl: "https://www.youtube.com/watch?v=HyWYpM_S-2c",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      duration: "PT4H00M", // ISO 8601 Duration

      tags: ["ReactJS", "Frontend", "JavaScript"],
      url: "https://yourwebsite.com/video/reactjs-full-course-video",
    },

    {
      id: 4,
      type: "News",
      slug: "openai-release-new-gpt-model-2025",
      title: "OpenAI Resmi Merilis GPT-6 — Lebih Cepat, Lebih Cerdas",
      description:
        "OpenAI mengumumkan model GPT-6 terbaru dengan peningkatan reasoning dan multimodal understanding.",
      content: CONTENT_RAW[3], // news article written in editor

      author: {
        name: "Sarah N.",
        avatar:
          "https://images.unsplash.com/photo-1516195851888-6f1a981a862e?q=80&w=705&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        url: "https://example.com/authors/sarah",
      },
      publisher: {
        name: "TechNews ID",
        logo: "https://example.com/technews-logo.png",
      },

      datePublished: "2025-02-20",
      dateModified: "2025-02-20",

      /* --- NEWS SPECIAL METADATA ---- */
      location: "San Francisco, CA",
      category: "Technology",

      tags: ["GPT-6", "OpenAI", "AI News"],
      thumbnail:
        "https://images.unsplash.com/photo-1677691820099-a6e8040aa077?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url: "https://yourwebsite.com/news/openai-release-new-gpt-model-2025",
    },
  ] satisfies readonly ContentResponse[];

  return contents.filter((c) => c.slug === selectSlug);
}
