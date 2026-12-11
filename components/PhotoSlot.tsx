import Image from "next/image";
import { Camera } from "lucide-react";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

// Woven placeholder: cream ground with a faint twill, so empty slots still read as cloth.
const TWILL =
  "repeating-linear-gradient(45deg, rgba(201,151,28,0.16) 0 2px, transparent 2px 9px), repeating-linear-gradient(-45deg, rgba(51,72,84,0.06) 0 1px, transparent 1px 9px)";

/**
 * A photo, or its placeholder. Zooms on hover when an ancestor has `group`;
 * real photos also drift with scroll (parallax) where scroll timelines exist.
 */
export function PhotoSlot({ photo, className, sizes = "(min-width: 1024px) 33vw, 100vw" }: { photo: Photo; className?: string; sizes?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#F4E9D3]", className)}>
      <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.07]">
        {photo.src ? (
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="parallax object-cover" />
        ) : (
          <div
            role="img"
            aria-label={`Photo placeholder: ${photo.alt}`}
            className="absolute inset-0 grid place-items-center"
            style={{ backgroundImage: TWILL }}
          >
            <div className="flex max-w-[30ch] flex-col items-center gap-1.5 px-4 text-center text-ink-muted">
              <Camera className="size-5 text-crimson" aria-hidden="true" />
              <span className="text-[0.65rem] font-bold tracking-[0.16em] uppercase">Photo placeholder</span>
              <span className="font-display text-sm leading-snug italic">{photo.alt}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
