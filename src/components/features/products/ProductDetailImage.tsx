"use client";
import Image from "next/image";

interface ProductImageProps {
  image?: string;
  name: string;
  gradient: string;
}

export default function ProductDetailImage({
  image,
  name,
  gradient,
}: ProductImageProps) {
  return (
    <div className="relative h-96 lg:h-[500px]">
      {image ? (
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          priority
          loading="lazy"
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <span className="text-white text-9xl font-bold opacity-20">
            {name?.charAt(0)}
          </span>
        </div>
      )}
    </div>
  );
}
