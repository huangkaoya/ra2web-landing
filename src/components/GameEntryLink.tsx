'use client';

import type { MouseEvent, ReactNode } from 'react';
import { chooseGameEntryUrl, GAME_ENTRY_URL } from '@/lib/game-entry';

function isPlainClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/** Open the primary game URL, or the fallback host when the browser check throws. */
export async function followGameEntry(event: MouseEvent<HTMLAnchorElement>): Promise<void> {
  if (event.defaultPrevented || !isPlainClick(event)) return;
  event.preventDefault();
  const pageUrl = event.currentTarget.href;

  const popup = window.open('about:blank', '_blank');
  if (popup) popup.opener = null;
  const destination = await chooseGameEntryUrl(pageUrl);
  if (popup && !popup.closed) {
    popup.location.replace(destination);
    return;
  }
  window.location.assign(destination);
}

type GameEntryLinkProps = {
  className?: string;
  rel?: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export default function GameEntryLink({ className, rel = 'nofollow', children, onClick }: GameEntryLinkProps) {
  return (
    <a
      href={GAME_ENTRY_URL}
      target="_blank"
      rel={rel}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        void followGameEntry(event);
      }}
    >
      {children}
    </a>
  );
}
