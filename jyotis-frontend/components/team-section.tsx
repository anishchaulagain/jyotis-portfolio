import Image from "next/image"
import { Star, Clock, Video, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const teamMembers = [
  {
    name: "ओम नाथ आचार्य",
    englishName: "Om Nath Acharya",
    role: "Senior Jyotish Acharya",
    image: "/nepali-hindu-priest-pandit-portrait.jpg",
    rating: 4.9,
    reviews: 328,
    experience: "25+ years",
    specialties: ["Birth Chart Analysis", "Muhurta"],
    price: "Rs. 750",
    hasVideo: true,
    hasCall: true,
    hasChat: true,
    color: "bg-orange-100",
  },
  {
    name: "केशव प. आचार्य",
    englishName: "Keshav P. Acharya",
    role: "Vedic Astrologer",
    image: "/nepali-astrologer-traditional-dress-portrait.jpg",
    rating: 4.8,
    reviews: 215,
    experience: "18+ years",
    specialties: ["Career Guidance", "Relationship Compatibility"],
    price: "Rs. 850",
    hasVideo: true,
    hasCall: true,
    hasChat: false,
    color: "bg-blue-100",
  },
]

const otherExperts = [
  {
    name: "ज्यो. लक्ष्मी प्रसाद घिमिरे",
    englishName: "Jyo. Laxmi Prasad Ghimire",
    role: "Jyotish & Vastu Expert",
    image: "/nepali-hindu-priest-elder-portrait.jpg",
    price: "रु. 800",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">विशेषज्ञ पण्डितहरू</h2>
            <p className="text-muted-foreground">अनुभवी र प्रमाणित पण्डितहरूसँग परामर्श लिनुहोस्</p>
          </div>
          <Button variant="outline" size="sm">
            4 पण्डितहरू
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="overflow-hidden border border-border">
              <div className={`h-32 ${member.color} relative`}>
                <div className="absolute right-3 top-3 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                </div>
              </div>
              <CardContent className="p-6 -mt-16 relative">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-full border-4 border-background object-cover mb-4"
                />

                <h3 className="font-bold text-foreground text-lg">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{member.role}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-foreground">{member.rating}</span>
                    <span>({member.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {member.experience}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {member.specialties.map((specialty) => (
                    <Badge key={specialty} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-4">
                  {member.hasVideo && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                      <Video className="h-4 w-4 text-blue-600" />
                    </div>
                  )}
                  {member.hasCall && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                      <Phone className="h-4 w-4 text-green-600" />
                    </div>
                  )}
                  {member.hasChat && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                      <MessageCircle className="h-4 w-4 text-purple-600" />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-foreground">{member.price}</span>
                    <span className="text-sm text-muted-foreground"> / परामर्श</span>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white">बुक गर्नुहोस्</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">अन्य पण्डितहरू</h3>
          <div className="space-y-3">
            {otherExperts.map((expert) => (
              <div
                key={expert.name}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-background"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={expert.image || "/placeholder.svg"}
                    alt={expert.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-foreground">{expert.name}</h4>
                    <p className="text-sm text-muted-foreground">{expert.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-foreground">{expert.price}</span>
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                    बुक गर्नुहोस्
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
