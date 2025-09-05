import Image from "next/image";

interface EventImageProps {
  image: string;
  title: string;
}

export default function EventImage({ image, title }: EventImageProps) {
  return (
    <div className="relative h-64 w-full">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
      />
    </div>
  );
}