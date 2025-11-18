"use client";

import { BooksCTAButtons } from "./books-cta-buttons";

export function BooksImage() {
  return (
    <div className="relative w-full">
      <img
        src="/home/books.png"
        alt="Books"
        className="w-full h-auto block"
      />
      <BooksCTAButtons />
    </div>
  );
}
