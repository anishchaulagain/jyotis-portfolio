import Image from "next/image"
import { Clock, MapPin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Annual Shraddha",
    nepaliTitle: "वार्षिक श्राद्ध",
    category: "Ancestral",
    image: "/hindu-temple-ritual-puja-ceremony.jpg",
    duration: "2-3 hours",
    location: "Home/Temple",
    participants: "Family members",
    price: "Rs2,100",
    featured: true,
  },
  {
    title: "Mahashivratri / Haritalika Teej Puja",
    nepaliTitle: "महाशिवरात्री / हरितालिका तीज पूजा",
    category: "Festivals",
    image: "/shiva-temple-puja-ceremony-hindu-ritual.jpg",
    duration: "3-4 hours",
    location: "Home/Temple",
    participants: "Devotees",
    price: "Rs2,100",
    featured: true,
  },
  {
    title: "Vastu Shanti",
    nepaliTitle: "वास्तु शान्ति",
    category: "Home",
    image: "/vastu-puja-home-blessing-ceremony.jpg",
    duration: "3-4 hours",
    location: "Property site",
    participants: "Family/Business members",
    price: "Rs5,100",
    featured: true,
  },
]

const categories = [
  { name: "श्राद्ध", count: 5 },
  { name: "पर्व-व्रत", count: 6 },
  { name: "गृह", count: 6 },
  { name: "संस्कार", count: 8 },
  { name: "विशेष", count: 5 },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Sacred Puja Services</h2>
            <p className="text-muted-foreground">
              प्रामाणिक हिन्दू संस्कार, परम्परागत अनुष्ठान र<br />
              आध्यात्मिक सेवाहरू
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button key={category.name} variant="outline" size="sm" className="rounded-full text-sm bg-transparent">
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={300}
                  height={200}
                  className="h-48 w-full object-cover"
                />
                <Badge className="absolute left-3 top-3 bg-foreground/80 text-background">{service.category}</Badge>
                {service.featured && <Badge className="absolute right-3 top-3 bg-orange-500 text-white">⭐ विशेष</Badge>}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                </div>
              </div>

              <CardContent className="p-4 space-y-4">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {service.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {service.location}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{service.participants}</span>
                  </div>
                  <span className="text-orange-600 font-semibold">{service.price}</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white">बुक गर्नुहोस्</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    विस्तार →
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
            सबै सेवाहरू हेर्नुहोस् →
          </Button>
        </div>
      </div>
    </section>
  )
}
