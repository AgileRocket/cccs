import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerNavigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Schools", href: "/schools" },
    { name: "Admissions", href: "/admissions" },
    { name: "Contact", href: "/contact" },
  ],
  contact: [
    { icon: Phone, text: "(520) 731-2100", href: "tel:5207312100" },
    { icon: Mail, text: "office@cccswarriors.org", href: "mailto:office@cccswarriors.org" },
    { icon: MapPin, text: "8725 E Speedway Blvd, Tucson, AZ 85710", href: "https://maps.google.com/?q=8725+E+Speedway+Blvd+Tucson+AZ+85710" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cccs-purple-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              Calvary Christian School
            </h3>
            <p className="text-sm text-white/80 mb-2">
              Excellence in Christian Education
            </p>
            <p className="text-sm text-white/70 italic">
              Love God • Love People • Love Out Loud
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerNavigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {footerNavigation.contact.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <item.icon className="h-5 w-5 text-cccs-purple-accent flex-shrink-0 mt-0.5" />
                  {item.href.startsWith("#") ? (
                    <span className="text-sm text-white/80">{item.text}</span>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {item.text}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-8">
          <p className="text-center text-sm text-white/60">
            © {currentYear} Calvary Christian School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
