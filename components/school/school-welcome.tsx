interface SchoolWelcomeProps {
  videoSrc: string;
  posterSrc?: string;
  paragraphs: string[];
}

export function SchoolWelcome({ videoSrc, posterSrc, paragraphs }: SchoolWelcomeProps) {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Video */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
              <video
                controls
                className="w-full h-full object-cover"
                poster={posterSrc || "/videos/elementary-poster.jpeg"}
              >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`${
                  paragraphs.length === 1
                    ? "text-xl md:text-2xl lg:text-3xl"
                    : "text-sm md:text-base"
                } text-gray-700 leading-relaxed`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
