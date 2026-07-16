import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, RefObject } from "react";
import type { HeroMediaItem } from "../content/siteContent";

type DragTransform = {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  dragging: boolean;
};

type DraggableHeroImageProps = {
  item: HeroMediaItem;
  centerImageRef: RefObject<HTMLElement | null>;
  isCenter: boolean;
  stackIndex: number;
};

function DraggableHeroImage({ item, centerImageRef, isCenter, stackIndex }: DraggableHeroImageProps) {
  const figureRef = useRef<HTMLElement | null>(null);
  const draggingRef = useRef(false);
  const originRef = useRef({
    pointerX: 0,
    pointerY: 0,
    x: 0,
    y: 0,
    centerX: 0,
    lastPointerX: 0,
  });
  const [transform, setTransform] = useState<DragTransform>({
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    dragging: false,
  });

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    const figure = figureRef.current;
    if (!figure) return;

    const rect = figure.getBoundingClientRect();
    originRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: transform.x,
      y: transform.y,
      centerX: rect.left + rect.width / 2,
      lastPointerX: event.clientX,
    };
    figure.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    setTransform((current) => ({ ...current, dragging: true }));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!draggingRef.current) return;
    const figure = figureRef.current;
    if (!figure) return;

    const origin = originRef.current;
    const deltaX = event.clientX - origin.pointerX;
    const deltaY = event.clientY - origin.pointerY;
    const movedCenterX = origin.centerX + deltaX;
    const centerDistance = Math.abs(window.innerWidth / 2 - movedCenterX);
    const proximity = Math.max(0, 1 - centerDistance / (window.innerWidth * 0.36));
    const centerHeight = centerImageRef.current?.offsetHeight ?? figure.offsetHeight;
    const maxScale = isCenter ? 1 : Math.max(1, centerHeight / figure.offsetHeight);
    const scale = 1 + (maxScale - 1) * proximity;
    const pointerVelocity = event.clientX - origin.lastPointerX;
    const rotation = Math.max(-2.25, Math.min(2.25, pointerVelocity * 0.15));

    origin.lastPointerX = event.clientX;
    setTransform({
      x: origin.x + deltaX,
      y: origin.y + deltaY,
      rotation,
      scale,
      dragging: true,
    });
  };

  const finishDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (figureRef.current?.hasPointerCapture(event.pointerId)) {
      figureRef.current.releasePointerCapture(event.pointerId);
    }
    setTransform((current) => ({ ...current, dragging: false, rotation: 0 }));
  };

  const style = {
    "--stack-index": stackIndex,
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0) rotate(${transform.rotation}deg) scale(${transform.scale})`,
    zIndex: transform.dragging ? 100 : Math.ceil(transform.scale * 10) + stackIndex,
  } as CSSProperties;

  return (
    <figure
      ref={(node) => {
        figureRef.current = node;
        if (isCenter) centerImageRef.current = node;
      }}
      className={`draggable-hero-image hero-media--${item.placement} ${transform.dragging ? "is-dragging" : ""}`}
      data-media-id={item.id}
      data-placement={item.placement}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      aria-label={`${item.alt}. Drag to reposition this image.`}
    >
      <img
        className="h-full w-full select-none"
        src={item.src}
        alt={item.alt}
        draggable="false"
        decoding="async"
        fetchPriority={isCenter ? "high" : "auto"}
        style={{ objectFit: item.objectFit, objectPosition: item.objectPosition }}
      />
    </figure>
  );
}

export default function DraggableHeroGallery({ items }: { items: readonly HeroMediaItem[] }) {
  const centerImageRef = useRef<HTMLElement | null>(null);
  const placementCounts = new Map<HeroMediaItem["placement"], number>();

  return (
    <div className="hero-images relative z-0 mt-5 grid grid-cols-12 items-end gap-3 md:-mt-[clamp(5rem,10vw,9.5rem)] md:gap-6">
      {items.map((item) => {
        const stackIndex = placementCounts.get(item.placement) ?? 0;
        placementCounts.set(item.placement, stackIndex + 1);
        return (
          <DraggableHeroImage
            key={item.id}
            item={item}
            centerImageRef={centerImageRef}
            isCenter={item.placement === "center" && stackIndex === 0}
            stackIndex={stackIndex}
          />
        );
      })}
    </div>
  );
}
