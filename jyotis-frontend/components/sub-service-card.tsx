import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarCheck } from "lucide-react"
import Image from "next/image"

interface SubServiceCardProps {
  subService: {
    name: string
    description?: string
    price?: number
    image?: string
  }
}

export function SubServiceCard({ subService }: SubServiceCardProps) {
  return (
    <Card className="overflow-hidden border-orange-100 bg-white shadow-sm transition-all hover:shadow-md hover:border-orange-200">
      {/* Image Section */}
      <div className="relative h-48 w-full bg-orange-50 overflow-hidden">
        {subService.image ? (
          <Image
            src={subService.image}
            alt={subService.name}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl text-orange-200">{subService.name.charAt(0)}</span>
          </div>
        )}
      </div>

      <CardHeader className="p-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold text-orange-950">
            {subService.name}
          </CardTitle>
          {subService.price && (
            <Badge variant="secondary" className="bg-orange-100 text-orange-700 whitespace-nowrap">
              Rs. {subService.price}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        {subService.description && (
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
            {subService.description}
          </p>
        )}
        <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white gap-2" size="sm">
          <CalendarCheck className="h-4 w-4" />
          Book Now
        </Button>
      </CardContent>
    </Card>
  )
}
