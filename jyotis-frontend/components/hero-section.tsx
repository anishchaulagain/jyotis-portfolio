"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, Calendar, ArrowRight } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useRef } from "react"

const heroSlides = [
  {
    id: 1,
    type: "consultation",
    image: "/nepali-pandit-astrologer-vedic-traditional-dress-m.jpg",
    badge: "Vedic Astrology Experts",
    title: "Jyotish Consultation Services",
    description: "Gain clarity and insight into your life's journey with our expert Vedic astrology consultations. Our certified astrologers provide detailed readings for your past, present, and future.",
    primaryButton: "Book Consultation",
    secondaryButton: "View Services",
    stats: [
      { label: "Birth Chart", sub: "Kundali reading", icon: Star, color: "orange" },
      { label: "Predictions", sub: "Future forecast", icon: Calendar, color: "purple" },
    ]
  },
  {
    id: 2,
    type: "pandit",
    image: "/vedic-puja-ceremony-hindu-ritual-fire.jpg",
    badge: "Sacred Vedic Rituals",
    title: "Book Experienced Pandits",
    description: "Perform authentic Vedic pujas and rituals with our highly experienced and verified Pandits. Bring peace, prosperity, and spiritual blessings to your home and family.",
    primaryButton: "Book Pandit",
    secondaryButton: "Explore Pujas",
    stats: [
      { label: "Vedic Puja", sub: "Authentic Rituals", icon: Star, color: "red" },
      { label: "Havan / Yagya", sub: "Fire Ceremonies", icon: Calendar, color: "yellow" },
    ]
  },
]

export function HeroSection() {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section className="relative overflow-hidden bg-background">
      <Carousel
        plugins={[plugin.current as any]}
        className="w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {heroSlides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative min-h-[600px] lg:min-h-[700px] flex items-center bg-gradient-to-b from-orange-50/50 to-background pt-20 pb-16 lg:pt-32 lg:pb-24">
                <div className="container mx-auto px-4">
                  <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className="space-y-8 animate-in fade-in slide-in-from-left-10 duration-700">
                      <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 border border-orange-200">
                        <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
                        {slide.badge}
                      </div>

                      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance leading-tight">
                        {slide.title}
                      </h1>

                      <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                        {slide.description}
                      </p>

                      <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-200/50 transition-all hover:scale-105">
                          {slide.primaryButton}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-800"
                        >
                          {slide.secondaryButton}
                        </Button>
                      </div>

                      {/* Stats / Features Grid */}
                      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-orange-100">
                        {slide.stats.map((stat, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${stat.color}-100`}>
                              <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{stat.label}</p>
                              <p className="text-sm text-muted-foreground">{stat.sub}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Social Proof (Common for both) */}
                      <div className="flex items-center gap-4 pt-4">
                        <div className="flex -space-x-3">
                          <Image src="/indian-man-headshot.png" alt="Client" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-background object-cover" />
                          <Image src="/indian-woman-professional-headshot.png" alt="Client" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-background object-cover" />
                          <Image src="/nepali-man-professional-headshot.jpg" alt="Client" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-background object-cover" />
                          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-orange-100 text-xs font-medium text-orange-700">
                            +1k
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Trusted by <span className="font-semibold text-foreground">1,000+</span> devotees
                        </p>
                      </div>
                    </div>

                    {/* Image Content */}
                    <div className="relative animate-in fade-in slide-in-from-right-10 duration-1000 delay-200">
                      <div className="relative mx-auto max-w-md lg:max-w-none">
                        {/* Decorative Elements */}
                        <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
                        <div className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
                        
                        <div className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white/50 backdrop-blur-sm">
                          <Image
                            src={slide.image || "/placeholder.svg"}
                            alt={slide.title}
                            width={800}
                            height={800}
                            className="h-[500px] lg:h-[600px] w-full object-cover transform hover:scale-105 transition-transform duration-700"
                            priority={slide.id === 1}
                          />
                          
                          {/* Floating Badge */}
                          <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/50">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-bold text-gray-900">{slide.type === 'consultation' ? 'Expert Astrologers' : 'Verified Pandits'}</p>
                                  <p className="text-xs text-gray-600">Available 24/7</p>
                                </div>
                                <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-lg">
                                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                  <span className="text-xs font-medium text-green-700">Online Now</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 lg:left-8 border-orange-200 text-orange-700 hover:bg-orange-100 hover:text-orange-900 h-12 w-12" />
        <CarouselNext className="right-4 lg:right-8 border-orange-200 text-orange-700 hover:bg-orange-100 hover:text-orange-900 h-12 w-12" />
      </Carousel>
    </section>
  )
}
