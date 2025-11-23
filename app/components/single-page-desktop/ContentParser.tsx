"use client";

import { parseHTMLContent } from "./utils/utils";

function ContentParser({ content }: { content: string }) {
  const { content: finalContent } = parseHTMLContent(content);

  return finalContent;
}

export default ContentParser;
