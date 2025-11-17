import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerNavigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Athletics", href: "/athletics" },
    { name: "Admissions", href: "/admissions" },
    { name: "News", href: "/news" },
    { name: "Contact", href: "/contact" },
  ],
  contact: [
    { icon: Phone, text: "(555) 123-4567", href: "tel:5551234567" },
    { icon: Mail, text: "info@cccswarriors.org", href: "mailto:info@cccswarriors.org" },
    { icon: MapPin, text: "123 Warriors Way, City, ST 12345", href: "#" },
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
            <h3 className="text-2xl font-heading font-bold mb-4">CCCS Warriors</h3>
            <p className="text-sm text-white/80">
              Excellence in Christian Education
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
