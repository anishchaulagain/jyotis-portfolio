"use client"

import { useEffect, useState } from "react"
import { Service } from "@/types/service"
import { ServiceCard } from "@/components/service-card"
import { Loader2 } from "lucide-react"

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/services")
        if (!response.ok) {
          throw new Error("Failed to fetch services")
        }
        const data = await response.json()
        setServices(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  // Fallback data for when API is not available (e.g. no MongoDB)
  // const fallbackServices: Service[] = [
  //   {
  //     _id: "1",
  //     title: "श्राद्ध तथा पितृ सम्बन्धी सेवा",
  //     description: "Shraddha and Ancestral Services",
  //     icon: "https://cdn-icons-png.flaticon.com/512/7406/7406910.png",
  //     children: [
  //       { name: "वार्षिक श्राद्ध", description: "Annual Shraddha", price: 5100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
  //       { name: "सोह्र श्राद्ध", description: "Sorha Shraddha", price: 3100, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
  //       { name: "तर्पण सेवा", description: "Tarpan Service", price: 1100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
  //     ],
  //   },
  //   {
  //     _id: "2",
  //     title: "पर्व–व्रत तथा विशेष पूजाहरू",
  //     description: "Festivals and Special Pujas",
  //     icon: "https://cdn-icons-png.flaticon.com/512/2555/2555013.png",
  //     children: [
  //       { name: "एकादशी व्रत पूजा", description: "Ekadashi Vrat Puja", price: 2100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
  //       { name: "जनै पूर्णिमा पूजा", description: "Janai Purnima Puja", price: 1500, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
  //       { name: "महाशिवरात्रि", description: "Maha Shivaratri Puja", price: 5100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
  //       { name: "हरितालिका तीज पूजा", description: "Teej Puja", price: 3100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
  //     ],
  //   },
  //   {
  //     _id: "3",
  //     title: "गृह तथा व्यापार पूजा",
  //     description: "Home and Business Puja",
  //     icon: "https://cdn-icons-png.flaticon.com/512/609/609803.png",
  //     children: [
  //       { name: "वास्तु शान्ति", description: "Vastu Shanti", price: 11000, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
  //       { name: "गृह प्रवेश पूजा", description: "Griha Pravesh", price: 15000, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
  //       { name: "व्यवसाय आरम्भ पूजा", description: "Business Opening", price: 7100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
  //     ],
  //   },
  //   {
  //     _id: "4",
  //     title: "संस्कार सेवा",
  //     description: "Sanskar Services",
  //     icon: "https://cdn-icons-png.flaticon.com/512/3655/3655586.png",
  //     children: [
  //       { name: "अन्नप्राशन", description: "Pasni / Rice Feeding", price: 3100, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
  //       { name: "नामकरण", description: "Naming Ceremony", price: 2100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
  //       { name: "उपनयन / ब्रतबन्ध", description: "Bratabandha", price: 15000, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
  //     ],
  //   },
  // ]

  // if (error) {
  //   // Instead of showing error, show fallback data with a toast/alert
  //   if (services.length === 0) {
  //       setServices(fallbackServices);
  //       // We can optionally show a small banner saying "Using offline mode"
  //   }
  // }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 to-white py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-orange-950 sm:text-4xl lg:text-5xl">
            Our Karmakanda Services
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We provide authentic Vedic rituals and pujas performed by experienced Pandits.
            Choose from our wide range of spiritual services.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
        
        {services.length === 0 && (
            <div className="text-center text-muted-foreground py-12">
                No services found. Please check back later.
            </div>
        )}
      </div>
    </div>
  )
}
