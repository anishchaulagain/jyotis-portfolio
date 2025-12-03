import { Clock, Globe, Shield, Zap, Video, Headphones, Users, Smartphone } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Access our services anytime, anywhere",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connect with expert pandits worldwide",
  },
  {
    icon: Shield,
    title: "Authentic Rituals",
    description: "Ensuring the sanctity of traditions",
  },
  {
    icon: Zap,
    title: "Instant Consultations",
    description: "Quick answers to spiritual queries",
  },
  {
    icon: Video,
    title: "Live Streaming",
    description: "Watch rituals in real-time",
  },
  {
    icon: Headphones,
    title: "Audio Guidance",
    description: "Step-by-step ritual instructions",
  },
  {
    icon: Users,
    title: "Community Forums",
    description: "Connect with like-minded individuals",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Access services on-the-go",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience authentic Vedic traditions with modern convenience
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border-0 bg-background hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100">
                  <feature.icon className="h-7 w-7 text-orange-600" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
