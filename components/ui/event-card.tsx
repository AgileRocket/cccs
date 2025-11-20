import Image from "next/image";

interface EventCardProps {
  title: string;
  description: string;
  image: string;
}

export function EventCard({ title, description, image }: EventCardProps) {
  return (
    <div className="flex-shrink-0 w-[320px] mx-4">
      <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="320px"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-heading font-bold text-cccs-purple-primary mb-3">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
