"use client";

import { useState } from "react";

export type EmbedText = { noteBefore: string; noteAfter: string; load: string };

/**
 * An embedded page of another provider (Google, Facebook). It loads only after a
 * click, so no visitor data goes to the provider before.
 */
export default function ClickToLoad({
  src,
  title,
  provider,
  text,
  className,
}: {
  src: string;
  title: string;
  provider: string;
  text: EmbedText;
  className: string;
}) {
  const [allowed, setAllowed] = useState(false);

  if (!allowed) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center gap-4 p-6 text-center`}
      >
        <p className="max-w-sm text-sm text-muted">
          {text.noteBefore}
          {provider}
          {text.noteAfter}
        </p>
        <button
          type="button"
          onClick={() => setAllowed(true)}
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-coal"
        >
          {text.load}
        </button>
      </div>
    );
  }

  return (
    <iframe
      title={title}
      src={src}
      className={className}
      style={{ border: 0 }}
      referrerPolicy="no-referrer-when-downgrade"
      allow="encrypted-media"
    />
  );
}
