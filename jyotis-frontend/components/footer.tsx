import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500">
                <span className="text-lg font-bold text-white">DK</span>
              </div>
              <span className="text-lg font-semibold">Digital Karmakanda</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Your trusted partner for authentic Vedic rituals and astrology consultations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-orange-400">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#team" className="hover:text-orange-400">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-orange-400">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-orange-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Online Pooja
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Jyotish Consultation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Kundali Matching
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Vaastu Services
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-orange-400">
                  Spiritual Counseling
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-orange-500 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-orange-500 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-orange-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-orange-500 transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/70">
          <p>© {new Date().getFullYear()} Digital Karmakanda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
