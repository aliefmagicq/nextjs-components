import ContentParser from "@/app/components/single-page-desktop/ContentParser";
import { contentArticleResponse } from "@/app/components/single-page-desktop/data/content";
import LayoutClient from "./LayouClient";

export const revalidate = 60;

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    { slug: "business", "slug-content": "8-seo-courses-that-teach-you-seo" },
    { slug: "business", "slug-content": "keychron-k6-pro-review" },
    { slug: "business", "slug-content": "reactjs-full-course-video" },
    { slug: "business", "slug-content": "openai-release-new-gpt-model-2025" },
  ];
}

async function SlugDetailPage({
  params,
}: {
  params: Promise<{ slug: string; "slug-content": string }>;
}) {
  /** params */
  const getParams = await params;
  const slugContent = getParams["slug-content"];

  /** load data dari api */
  const res = await contentArticleResponse({
    selectSlug: slugContent,
  });

  /** get response and payload */
  const payLoad = res[0];
  const { content } = payLoad;

  /** create metadata */
  const authorInfo = {
    avatar: payLoad.author.avatar || "",
    name: payLoad.author.name || "",
    date: payLoad.datePublished || "",
    url: payLoad.author.url || "",
  };
  const title = payLoad.title;
  const thumbnail = payLoad.thumbnail || "";

  return (
    <LayoutClient
      content={content}
      authorInfo={authorInfo}
      title={title}
      thumbnail={thumbnail}
    >
      <div className="tiptap text-[min(3vw,18px)] px-2 lg:px-0">
        {res.length < 1 ? (
          <p>no content selected</p>
        ) : (
          <ContentParser content={content} />
        )}
      </div>
    </LayoutClient>
  );
}

export default SlugDetailPage;
