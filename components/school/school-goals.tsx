import Image from "next/image";

interface Goal {
  text: string;
}

interface SchoolGoalsProps {
  goals: Goal[];
  images: string[];
}

export function SchoolGoals({ goals, images }: SchoolGoalsProps) {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Photo Strip */}
          <div className="mb-12 overflow-hidden">
            <div className="flex gap-4 justify-center flex-wrap md:flex-nowrap">
              {images.slice(0, 5).map((image, index) => (
                <div
                  key={index}
                  className="relative w-full md:w-1/5 aspect-[4/3] rounded-lg overflow-hidden shadow-md flex-shrink-0"
                >
                  <Image
                    src={image}
                    alt={`School photo ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 20vw"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Goals Content */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            {/* Left Side - Title */}
            <div className="w-full md:w-2/5 text-center md:text-left border-r-0 md:border-r-2 md:border-gray-200 md:pr-8">
              <h2 className="text-6xl md:text-7xl font-heading font-bold text-cccs-purple-primary mb-4">
                GOALS
              </h2>
              <p className="text-lg md:text-xl text-gray-700">
                We want our students to flourish. Here&apos;s how.
              </p>
            </div>

            {/* Right Side - Goals Grid */}
            <div className="w-full md:w-3/5">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {goals.map((goal, index) => (
                  <div
                    key={index}
                    className="text-center p-4 hover:bg-cccs-purple-light rounded-lg transition-colors"
                  >
                    <h3 className="text-base md:text-lg font-heading font-semibold text-gray-900">
                      {goal.text}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
