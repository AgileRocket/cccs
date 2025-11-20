interface Goal {
  text: string;
}

interface SchoolGoalsProps {
  goals: Goal[];
}

export function SchoolGoals({ goals }: SchoolGoalsProps) {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Goals Content */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            {/* Left Side - Title */}
            <div className="w-full md:w-2/5 text-center border-r-0 md:border-r-2 md:border-gray-200 md:pr-8">
              <h2 className="text-6xl md:text-7xl font-heading font-bold text-cccs-purple-primary mb-4">
                GOALS
              </h2>
              <p className="text-lg md:text-xl text-gray-700">
                We want our students to flourish.
                <br />
                Here&apos;s how.
              </p>
            </div>

            {/* Right Side - Goals Flexbox */}
            <div className="w-full md:w-3/5 flex justify-center">
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-2xl">
                {goals.map((goal, index) => (
                  <div
                    key={index}
                    className="text-center p-4 hover:bg-cccs-purple-light rounded-lg transition-colors"
                  >
                    <h3 className="text-base md:text-lg font-heading font-semibold text-gray-900 whitespace-nowrap">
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
