"use client"

import { useState } from "react"
import { Service } from "@/types/service"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { SubServiceCard } from "./sub-service-card"

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const [showAll, setShowAll] = useState(false)
  
  // Show only first 3 sub-services initially
  const visibleSubServices = showAll ? service.children : service.children.slice(0, 3)
  const hasMore = service.children.length > 3

  return (
    <div className="mb-12">
      {/* Service Heading with View More Button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-orange-950">
          {service.title}
        </h2>
        {hasMore && (
          <Button
            variant="outline"
            className="border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-800 gap-2"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "View Less" : "View More"}
            <ChevronRight className={`h-4 w-4 transition-transform ${showAll ? "rotate-90" : ""}`} />
          </Button>
        )}
      </div>

      {/* Sub-services Description */}
      {service.description && (
        <p className="text-muted-foreground mb-6">{service.description}</p>
      )}

      {/* Sub-services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSubServices.map((subService, index) => (
          <SubServiceCard key={subService._id || index} subService={subService} />
        ))}
      </div>
    </div>
  )
}
