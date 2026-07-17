import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { MediaAsset } from "../content/models";

export type ActiveServiceMedia = {
  index: number;
  title: string;
  media: readonly MediaAsset[];
  anchorX: number;
  anchorY: number;
  rotation: number;
};

export default function ServiceMediaBackdrop({ active }: { active: ActiveServiceMedia | null }) {
  const [assetIndex, setAssetIndex] = useState(0);

  useEffect(() => {
    setAssetIndex(0);
    if (
      !active ||
      active.media.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const interval = window.setInterval(
      () => setAssetIndex((current) => (current + 1) % active.media.length),
      900,
    );
    return () => window.clearInterval(interval);
  }, [active]);

  const activeAsset = active?.media[assetIndex];
  const style = active
    ? ({
        "--service-anchor-x": `${active.anchorX}px`,
        "--service-anchor-y": `${active.anchorY}px`,
        "--service-rotation": `${active.rotation}deg`,
      } as CSSProperties)
    : undefined;

  return (
    <div
      className={`service-media-backdrop ${active ? "is-active" : ""}`}
      data-service-title={active?.title}
      aria-hidden="true"
      style={style}
    >
      {activeAsset?.kind === "image" ? (
        <img
          key={activeAsset.src}
          className={activeAsset.src.includes("frame-") ? "is-sequence-frame" : undefined}
          src={activeAsset.src}
          alt=""
          decoding="async"
          style={{ objectPosition: activeAsset.objectPosition }}
        />
      ) : null}
      {activeAsset?.kind === "video" ? (
        <video
          key={activeAsset.src}
          src={activeAsset.src}
          poster={activeAsset.poster}
          autoPlay
          muted
          loop
          playsInline
          style={{ objectPosition: activeAsset.objectPosition }}
        />
      ) : null}
    </div>
  );
}
