"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CurriculumItem } from "@/lib/curriculum-data";

interface CurriculumCardProps {
  item: CurriculumItem;
}

export function CurriculumCard({ item }: CurriculumCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    console.log('Card clicked:', item.title);
    setIsOpen(true);
  };

  return (
    <>
      <div
        className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow h-full flex flex-col"
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <div className="relative aspect-[4/3]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4 text-center flex items-center justify-center min-h-[4rem]">
          <h3 className={`font-heading font-bold text-gray-900 whitespace-nowrap overflow-hidden text-ellipsis ${item.title.length > 30 ? 'text-xs' : ''}`}>
            {item.title}
          </h3>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="!max-w-[1200px] w-[95vw] max-h-[85vh] overflow-y-auto sm:!max-w-[1200px] p-8">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <DialogTitle className="text-2xl font-semibold text-gray-900">
                {item.category}
              </DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-6 px-2">
            {/* Description if exists */}
            {item.description && (
              <p className="text-gray-700 leading-relaxed">
                {item.description}
              </p>
            )}

            {/* Goals Section if exists */}
            {item.goals.length > 0 && (
              <div>
                <h4 className="text-lg font-heading font-bold text-gray-900 mb-3">
                  Learning Goals
                </h4>
                <ul className="space-y-2">
                  {item.goals.map((goal, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-cccs-purple-primary mt-1 flex-shrink-0">✦</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Additional Details - render markdown-style formatting */}
            {item.details && (
              <div className="prose prose-base max-w-none">
                {item.details.split('\n\n').map((paragraph, index) => {
                  // Check if paragraph is a heading (starts with **)
                  if (paragraph.startsWith('**') && paragraph.includes('**')) {
                    const headingText = paragraph.replace(/\*\*/g, '');
                    return (
                      <h3 key={index} className="text-xl font-bold text-gray-900 mt-6 mb-3">
                        {headingText}
                      </h3>
                    );
                  }
                  // Regular paragraph with possible italic text
                  return (
                    <p key={index} className="text-base text-gray-700 leading-relaxed mb-4">
                      {paragraph.split('*').map((part, i) =>
                        i % 2 === 1 ? <em key={i}>{part}</em> : part
                      )}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
