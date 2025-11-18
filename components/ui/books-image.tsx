"use client";

import Image from "next/image";
import { BooksCTAButtons } from "./books-cta-buttons";

export function BooksImage() {
  return (
    <div className="relative w-full">
      <Image
        src="/home/books.png"
        alt="Stack of educational books"
        width={1920}
        height={1080}
        className="w-full h-auto block"
        priority
        quality={85}
      />
      <BooksCTAButtons />
    </div>
  );
}
