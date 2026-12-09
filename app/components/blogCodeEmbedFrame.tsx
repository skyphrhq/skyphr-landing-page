"use client";

import { BLOG_EMBED_INITIAL_HEIGHT, BLOG_EMBED_MAX_HEIGHT } from "@/app/utils/constants/common.constant";
import { BLOG_EMBED_HEIGHT_MESSAGE, BLOG_EMBED_HEIGHT_REQUEST } from "@/app/utils/helpers/blogEmbed";
import { BlogCodeEmbedFrameInterface } from "@/app/utils/interface/common.interface";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

// Runs a blog Code Block's HTML in a sandboxed iframe. No `allow-same-origin`: the embed gets an opaque origin, so its
// scripts can't read or change this page, its cookies or storage. No `allow-top-navigation`, `allow-forms` or
// `allow-modals`: it can't redirect the page, submit forms or open alerts. Popups are allowed so its links open in a
// new tab (as a normal page, not sandboxed).
function BlogCodeEmbedFrame({ srcDoc, title, className }: BlogCodeEmbedFrameInterface) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(BLOG_EMBED_INITIAL_HEIGHT);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only this iframe's own height report counts; other frames and windows are ignored
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) return;
      const { type, height: reportedHeight } = (event.data ?? {}) as { type?: unknown; height?: unknown };
      if (type !== BLOG_EMBED_HEIGHT_MESSAGE || typeof reportedHeight !== "number" || !Number.isFinite(reportedHeight)) {
        return;
      }
      setHeight(Math.min(Math.max(Math.ceil(reportedHeight), 0), BLOG_EMBED_MAX_HEIGHT));
    };

    window.addEventListener("message", handleMessage);
    // The embed may have reported before this listener existed; the opaque origin only accepts "*" as target
    iframeRef.current?.contentWindow?.postMessage(BLOG_EMBED_HEIGHT_REQUEST, "*");
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleLoad = () => iframeRef.current?.contentWindow?.postMessage(BLOG_EMBED_HEIGHT_REQUEST, "*");

  return (
    <iframe
      ref={iframeRef}
      srcDoc={srcDoc}
      title={title}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      referrerPolicy="no-referrer"
      loading="lazy"
      onLoad={handleLoad}
      style={{ height }}
      className={twMerge("block w-full border-0 bg-transparent", className)}
    />
  );
}

export default BlogCodeEmbedFrame;
