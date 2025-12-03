"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">DK</span>
          </div>
          <span className="text-lg font-semibold text-foreground">Digital Karmakanda</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link
            href="#services"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Services
          </Link>
          <Link
            href="#team"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Our Team
          </Link>
          <Link
            href="#blog"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Blog
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm">
            Log In
          </Button>
          <Button size="sm" className="bg-primary text-primary-foreground">
            Sign Up
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="flex flex-col gap-4 p-4">
            <Link href="#" className="text-sm font-medium text-foreground">
              Home
            </Link>
            <Link href="#services" className="text-sm font-medium text-muted-foreground">
              Services
            </Link>
            <Link href="#team" className="text-sm font-medium text-muted-foreground">
              Our Team
            </Link>
            <Link href="#blog" className="text-sm font-medium text-muted-foreground">
              Blog
            </Link>
            <Link href="#contact" className="text-sm font-medium text-muted-foreground">
              Contact
            </Link>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Log In
              </Button>
              <Button size="sm" className="flex-1">
                Sign Up
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
