import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";

const footerNavigation = {
  extraLinks: [
    { name: "Careers", href: "/about" },
    { name: "Get to Know Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Make a Payment", href: "/admissions/apply" },
  ],
  contact: {
    phone: "(520) 731-2100",
    phoneHref: "tel:5207312100",
    email: "office@cccswarriors.org",
    emailHref: "mailto:office@cccswarriors.org",
    address: "8725 E Speedway Blvd",
    cityState: "Tucson, AZ 85710",
    mapHref: "https://maps.google.com/?q=8725+E+Speedway+Blvd+Tucson+AZ+85710",
  },
  social: [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/cccswarriors" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/cccswarriors" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-30 bg-cccs-purple-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Logo and Social */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/ccs_logo.png"
                alt="Calvary Christian School"
                width={120}
                height={100}
                className="w-auto h-24"
              />
            </Link>
            <div className="mb-4">
              <h3 className="uppercase text-white mb-1" style={{ fontFamily: 'var(--font-anton)', fontSize: '18px', letterSpacing: '0.05em', lineHeight: '1em', fontWeight: 400 }}>
                Calvary Christian School
              </h3>
              <p className="font-heading font-normal uppercase text-white/80" style={{ fontSize: '11px', letterSpacing: '-0.03em', lineHeight: '1em' }}>
                Love God • Love People • Love Out Loud
              </p>
            </div>
            <div className="flex gap-3">
              {footerNavigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-cccs-purple-accent transition-colors flex items-center justify-center text-white"
                >
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Middle Column: Extra Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-4">
              Extra Links
            </h4>
            <ul className="space-y-2">
              {footerNavigation.extraLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Middle Column: Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <a
                href={footerNavigation.contact.phoneHref}
                className="block hover:text-white transition-colors"
              >
                {footerNavigation.contact.phone}
              </a>
              <a
                href={footerNavigation.contact.emailHref}
                className="block hover:text-white transition-colors break-words"
              >
                {footerNavigation.contact.email}
              </a>
              <a
                href={footerNavigation.contact.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white transition-colors"
              >
                {footerNavigation.contact.address}<br />
                {footerNavigation.contact.cityState}
              </a>
            </div>
          </div>

          {/* Right Column: Map */}
          <div className="lg:col-span-4">
            <div className="w-full h-48 lg:h-full min-h-[200px] rounded-lg overflow-hidden border border-white/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d969.158681889889!2d-110.80474757599163!3d32.23642118071856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s8725%20E%20Speedway%20Blvd%208835%20and%208835%20E%20Speedway%20Blvd%2C%20Tucson%2C%20AZ%2085710!5e0!3m2!1sen!2sus!4v1763491699826!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Calvary Christian School Locations"
              />
            </div>
          </div>
        </div>

        {/* Bottom: Copyright and Powered By */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {currentYear} Calvary Christian School. All rights reserved.
            </p>
            <a
              href="https://agilerocket.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:underline hover:decoration-white/40 hover:underline-offset-4 transition-all"
            >
              <span>Powered By</span>
              <Image
                src="/AgileRocket_Logo.png"
                alt="AgileRocket"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <span className="font-semibold text-white">
                AGILE<span className="text-orange-500">ROCKET</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
