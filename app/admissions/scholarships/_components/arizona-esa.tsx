import { Button } from "@/components/ui/button";
import Image from "next/image";

const steps = [
  { number: 1, text: "Approved enrollment to CCS." },
  { number: 2, text: "Apply to ESA", isButton: true, link: "https://esaportal.azed.gov/" },
  { number: 3, text: "60 days to receive contract: Sign Contract" },
  { number: 4, text: "Wait to receive an email that your Class Wallet has been funded for the quarter.", linkText: "Class Wallet", link: "https://app.classwallet.com/login" },
  { number: 5, text: "Receive and submit an invoice provided by CCS to pay for each quarter." },
  { number: 6, text: "Send a receipt to CCS as proof of submission." },
];

export function ArizonaEsa() {
  return (
    <section className="py-16 md:py-24 bg-[#f5f0f7]">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            {/* Left side - Arizona ESA Logo */}
            <div className="flex flex-col items-center">
              <Image
                src="/graphics/photos/az.webp"
                alt="Arizona ESA - Empowerment Scholarship Account"
                width={300}
                height={350}
                className="object-contain"
              />
            </div>

            {/* Right side - Steps */}
            <div className="space-y-4">
              {steps.map((step) => (
                <div key={step.number} className="flex items-center gap-4">
                  {/* Number badge */}
                  <div className="flex-shrink-0 w-10 h-10 bg-[#43274A] text-white rounded-lg flex items-center justify-center font-semibold text-lg">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {step.isButton ? (
                      <Button asChild className="bg-[#22c55e] hover:bg-[#16a34a] text-white">
                        <a href={step.link} target="_blank" rel="noopener noreferrer">
                          {step.text}
                        </a>
                      </Button>
                    ) : step.linkText ? (
                      <p className="text-foreground/80 whitespace-nowrap">
                        {step.text.split(step.linkText)[0]}
                        <a
                          href={step.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {step.linkText}
                        </a>
                        {step.text.split(step.linkText)[1]}
                      </p>
                    ) : (
                      <p className="text-foreground/80 whitespace-nowrap">{step.text}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
