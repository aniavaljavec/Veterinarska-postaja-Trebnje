import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: Array<{
    src: string;
    alt: string;
  }>;
  className?: string;
}

export function ImageGallery({ images, className }: ImageGalleryProps) {
  return (
    <div
      className={cn("grid gap-4 sm:grid-cols-2", className)}
      data-testid="gallery-images"
      role="region"
      aria-label="Galerija slik"
    >
      {images.map((image, index) => (
        <figure
          key={index}
          tabIndex={0}
          className="group relative aspect-[4/3] overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          data-testid={`gallery-image-${index}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
            {image.alt}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
