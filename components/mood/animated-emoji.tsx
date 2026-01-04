"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

type AnimatedEmojiProps = {
  emoji: string;
  size?: number;
  className?: string;
  loop?: boolean;
};

// Map emoji to Noto Emoji Animation JSON URLs
const EMOJI_ANIMATIONS: Record<string, string> = {
  "😢": "https://fonts.gstatic.com/s/e/notoemoji/latest/1f622/lottie.json",
  "😕": "https://fonts.gstatic.com/s/e/notoemoji/latest/1f615/lottie.json",
  "😐": "https://fonts.gstatic.com/s/e/notoemoji/latest/1f610/lottie.json",
  "🙂": "https://fonts.gstatic.com/s/e/notoemoji/latest/1f642/lottie.json",
  "😄": "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/lottie.json",
};

export function AnimatedEmoji({ emoji, size = 48, className = "", loop = true }: AnimatedEmojiProps) {
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [loading, setLoading] = useState(true);
  const animationUrl = EMOJI_ANIMATIONS[emoji];

  useEffect(() => {
    if (!animationUrl) {
      setLoading(false);
      return;
    }

    fetch(animationUrl)
      .then((res) => res.json())
      .then((data) => {
        setAnimationData(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [animationUrl]);

  if (!animationUrl || loading) {
    // Fallback to regular emoji while loading or if animation not found
    return <span className={className} style={{ fontSize: size }}>{emoji}</span>;
  }

  if (!animationData) {
    return <span className={className} style={{ fontSize: size }}>{emoji}</span>;
  }

  return (
    <span className={className} style={{ display: 'inline-block', width: size, height: size }}>
      <Lottie
        animationData={animationData}
        loop={loop}
        style={{ width: size, height: size }}
      />
    </span>
  );
}
