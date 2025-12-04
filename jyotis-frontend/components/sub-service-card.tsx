import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarCheck, Clock, MapPin, Users } from "lucide-react"
import Image from "next/image"
import { SubService } from "@/types/service"

interface SubServiceCardProps {
  subService: SubService
}

export function SubServiceCard({ subService }: SubServiceCardProps) {
  return (
    <Card className="overflow-hidden border-orange-100 bg-white shadow-sm transition-all hover:shadow-md hover:border-orange-200 flex flex-col h-full">
      {/* Image Section */}
      <div className="relative h-48 w-full bg-orange-50 overflow-hidden shrink-0">
        {subService.image ? (
          <Image
            src={subService.image}
            alt={subService.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl text-orange-200">{subService.title.charAt(0)}</span>
          </div>
        )}
        {subService.category && (
          <Badge className="absolute left-3 top-3 bg-white/90 text-orange-950 hover:bg-white/100">
            {subService.category}
          </Badge>
        )}
        {subService.featured && (
          <Badge className="absolute right-3 top-3 bg-orange-500 text-white hover:bg-orange-600">
            ⭐ विशेष
          </Badge>
        )}
      </div>

      <CardHeader className="p-4 pb-2">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg font-semibold text-orange-950 line-clamp-1" title={subService.title}>
            {subService.title}
          </CardTitle>
          {subService.nepaliTitle && (
            <span className="text-sm font-medium text-orange-700/80">
              {subService.nepaliTitle}
            </span>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-4 pt-2 flex flex-col gap-4 grow">
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {subService.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-orange-400" />
              {subService.duration}
            </div>
          )}
          {subService.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              {subService.location}
            </div>
          )}
        </div>

        {subService.description && (
          <p className="text-sm text-muted-foreground line-clamp-2" title={subService.description}>
            {subService.description}
          </p>
        )}

        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between pt-2 border-t border-orange-100">
            {subService.participants && (
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-orange-400" />
                <span className="text-xs text-muted-foreground">{subService.participants}</span>
              </div>
            )}
            {subService.price && (
              <span className="text-base font-bold text-orange-600">
                Rs. {subService.price.toLocaleString()}
              </span>
            )}
          </div>

          <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white gap-2" size="sm">
            <CalendarCheck className="h-4 w-4" />
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
