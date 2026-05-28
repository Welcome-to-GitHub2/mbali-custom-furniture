import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react"

const productLinks = [
  { name: "Headboards", href: "/headboards" },
  { name: "Couches & Sofas", href: "/couches" },
  { name: "Wardrobes", href: "/wardrobes" },
  { name: "TV Stands", href: "/tv-stands" },
  { name: "Bedroom Packages", href: "/bedroom-packages" },
]

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Design Studio", href: "/design-studio" },
  { name: "Custom Orders", href: "/custom-orders" },
  { name: "Bed Size Guide", href: "/bed-size-guide" },
  { name: "Service Areas", href: "/service-areas" },
  { name: "Contact", href: "/contact" },
]

const serviceAreas = [
  "KwaMhlanga",
  "Siyabuswa", 
  "Bronkhorstspruit",
  "Pretoria",
  "Centurion",
  "Midrand",
  "Johannesburg",
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-cream" role="contentinfo">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Image
              src="/images/logo.png"
              alt="Mbali Custom Furniture & Interiors"
              width={180}
              height={90}
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-cream/70 text-sm leading-relaxed">
              Custom-made luxury furniture for stylish modern homes. Crafting premium headboards, couches, wardrobes, and complete bedroom solutions with passion and precision.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/mbalicustomfurniture"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/mbalicustomfurniture"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Our Products</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-cream/70 text-sm">
                  KwaMhlanga, Mpumalanga<br />
                  South Africa
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold flex-shrink-0" />
                <a 
                  href="tel:+27695535226" 
                  className="text-cream/70 hover:text-gold transition-colors text-sm"
                >
                  +27 69 553 5226
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold flex-shrink-0" />
                <a 
                  href="mailto:mbalicustomfurnitureninterior@gmail.com"
                  className="text-cream/70 hover:text-gold transition-colors text-sm"
                >
                  mbalicustomfurnitureninterior@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-cream/70 text-sm">
                  Mon - Fri: 7am - 5pm<br />
                  Sat: 7am - 2pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-12 pt-8 border-t border-cream/10">
          <h3 className="font-serif text-lg font-semibold mb-4">Service Areas</h3>
          <div className="flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <Link
                key={area}
                href="/service-areas"
                className="px-3 py-1 text-xs bg-cream/10 rounded-full text-cream/70 hover:bg-gold hover:text-charcoal transition-colors"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/50">
            <p>&copy; {currentYear} Mbali Custom Furniture & Interiors. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
