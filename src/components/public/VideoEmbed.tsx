"use client";

import { useEffect, useId, useState } from "react";

const THUMBNAILS: Record<string, string> = {
  "Behind the Scenes at Isuzu Truck": "/media/videos/behind-the-scenes.webp",
  "Isuzu Grafter Green": "/media/videos/grafter-green.webp",
  "Features Video - 7.5t Walk Around": "/media/videos/walkaround-75.webp",
};

function isPhone() {
  return window.matchMedia("(max-width: 767px)").matches;
}

export function VideoEmbed({
  youtubeId,
  title,
}: {
  youtubeId: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const titleId = useId();
  const thumbnail = THUMBNAILS[title] ?? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="group relative aspect-video w-full min-h-[12rem] overflow-hidden rounded-xl bg-black shadow-industrial touch-manipulation"
        onClick={() => {
          setPhone(isPhone());
          setOpen(true);
        }}
        aria-label={`Play video: ${title}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <span
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/45"
          aria-hidden
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-container text-white shadow-lg">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </button>

      {open && (
        <div className={phone ? "fixed inset-0 z-[80] bg-black" : "fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"}>
          <button
            type="button"
            className="absolute inset-0 bg-black/75"
            aria-label="Close video"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={
              phone
                ? "relative flex h-full w-full flex-col"
                : "relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            }
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white">
              <p id={titleId} className="truncate text-sm font-semibold">
                {title}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="shrink-0 rounded-full px-3 py-1 text-sm font-semibold hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className={phone ? "relative min-h-0 flex-1" : "relative aspect-video"}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
