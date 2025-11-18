import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ContentCardProps {
  title: string;
  description?: string;
  image?: string;
  href?: string;
  className?: string;
  imageClassName?: string;
  overlay?: boolean;
  textColor?: "light" | "dark";
}

export function ContentCard({
  title,
  description,
  image,
  href,
  className,
  imageClassName,
  overlay = true,
  textColor = "light",
}: ContentCardProps) {
  const content = (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl",
        className
      )}
    >
      {/* Image */}
      {image && (
        <div className={cn("relative h-64 w-full", imageClassName)}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          )}
        </div>
      )}

      {/* Content */}
      <div
        className={cn(
          "p-6",
          image && overlay && "absolute bottom-0 left-0 right-0",
          textColor === "light" ? "text-white" : "text-foreground"
        )}
      >
        <h3
          className={cn(
            "text-2xl font-heading font-bold mb-2",
            textColor === "light" ? "text-white" : "text-cccs-purple-primary"
          )}
        >
          {title}
        </h3>
        {description && (
          <p
            className={cn(
              "text-sm mb-4",
              textColor === "light" ? "text-white/90" : "text-muted-foreground"
            )}
          >
            {description}
          </p>
        )}
        {href && (
          <div className="flex items-center gap-2 text-sm font-medium text-cccs-purple-accent">
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
